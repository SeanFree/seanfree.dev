/// <reference lib="webworker" />

import { Attributes } from './Attributes'
import {
  Canvas2DWorker,
  type CanvasCreateMessage,
  type CanvasMessage,
  type WorkerMessage,
} from './Canvas2DWorker'
import { angle, dist, lerp } from './utils'

type RGB = [number, number, number]

type ParticleGridCreateMessage = Required<
  WorkerMessage<
    'create',
    CanvasCreateMessage['payload'] & {
      color: RGB
      reducedMotion: boolean
    }
  >
>
type ParticleGridColorMessage = Required<WorkerMessage<'color', { color: RGB }>>
type MouseEnterMessage = Required<
  WorkerMessage<'mouseenter', { x: number; y: number }>
>
type MouseMoveMessage = Required<
  WorkerMessage<'mousemove', { x: number; y: number }>
>
type MouseLeaveMessage = WorkerMessage<'mouseleave'>

export type ParticleGridMessage =
  | Exclude<CanvasMessage, CanvasCreateMessage>
  | ParticleGridCreateMessage
  | ParticleGridColorMessage
  | MouseEnterMessage
  | MouseMoveMessage
  | MouseLeaveMessage

const particleKeys = ['x', 'y', 'vx', 'vy', 'bx', 'by'] as const

class ParticleGrid extends Canvas2DWorker {
  mouseEntered = false

  private imageBuffer = new ImageData(1, 1)
  private particles = new Attributes(0, particleKeys)
  private mouse: [number, number] = [0, 0]
  private repelTarget: [number, number] = [0, 0]
  private mouseLerpAmt = 0.25
  private repelThreshold = 60
  private positionLerpAmt = 0.25
  private velocityLerpAmt = 0.1
  private settleFrames = 200
  private color: [number, number, number, number] = [0, 0, 0, 255]

  constructor() {
    super({ clearColor: 'black' })

    addEventListener(
      'message',
      ({ data }: MessageEvent<ParticleGridMessage>) => {
        switch (data.type) {
          case 'create':
            this.setColor(data.payload.color)
            if (data.payload.reducedMotion) this.drawSettled()
            break
          case 'color':
            this.setColor(data.payload.color)
            if (!this.isRunning) this.draw()
            break
          case 'mouseenter':
            this.mouseEntered = true
            this.mouse = [data.payload.x, data.payload.y]
            break
          case 'mousemove':
            this.mouse = [data.payload.x, data.payload.y]
            break
          case 'mouseleave':
            this.mouseEntered = false
            break
          default:
            break
        }
      },
    )
  }

  private setColor([r, g, b]: RGB) {
    this.color = [r, g, b, 255]
  }

  private mapParticles() {
    const [width, height] = this.canvasSize
    const grid: number[] = []

    for (let i = 0; i < width * height; i += 6) {
      const x = i % width
      const y = (i / width) | 0

      grid.push(x, y, 0, 0, x, y)
    }

    const particles = new Attributes(grid.length / 6, particleKeys)
    particles.set(grid, 0)

    return particles
  }

  private outOfBounds(x: number, y: number) {
    const [width, height] = this.canvasSize

    return x < 1 || x > width - 1 || y < 1 || y > height - 1
  }

  private updatePixelCoords(
    x: number,
    y: number,
    vx: number,
    vy: number,
    bx: number,
    by: number,
  ): [number, number, number, number] {
    const rd = Math.max(dist(x, y, ...this.repelTarget), 1)
    const phi = angle(...this.repelTarget, x, y)
    const f = Math.pow(this.repelThreshold, 2) / rd

    const dx = bx - x
    const dy = by - y

    vx = lerp(vx, dx + Math.cos(phi) * f, this.velocityLerpAmt)
    vy = lerp(vy, dy + Math.sin(phi) * f, this.velocityLerpAmt)

    x = lerp(x, x + vx, this.positionLerpAmt)
    y = lerp(y, y + vy, this.positionLerpAmt)

    return [x, y, vx, vy]
  }

  private update() {
    const [width, height] = this.canvasSize
    const [tx, ty] = this.mouseEntered
      ? this.mouse
      : [width * 0.5, height * 0.5]

    this.repelTarget[0] = lerp(this.repelTarget[0], tx, this.mouseLerpAmt)
    this.repelTarget[1] = lerp(this.repelTarget[1], ty, this.mouseLerpAmt)
  }

  private drawParticles() {
    const [width] = this.canvasSize
    const { data } = this.imageBuffer

    data.fill(0)

    this.particles.map(([x, y, vx, vy, bx, by]) => {
      const px = x | 0
      const py = y | 0

      if (!this.outOfBounds(px, py)) {
        data.set(this.color, 4 * (px + py * width))
      }

      return [...this.updatePixelCoords(x, y, vx, vy, bx, by), bx, by]
    })

    this.buffer.putImageData(this.imageBuffer, 0, 0)
  }

  private composite() {
    const ctx = this.context

    ctx.save()

    ctx.filter = 'blur(4px) saturate(200%)'
    ctx.drawImage(this.buffer.canvas, 0, 0)

    ctx.filter = 'blur(0)'
    ctx.globalCompositeOperation = 'lighter'
    ctx.drawImage(this.buffer.canvas, 0, 0)

    ctx.restore()
  }

  private drawSettled() {
    for (let i = 0; i < this.settleFrames; i++) this.drawParticles()

    this.draw()
  }

  protected onResize(width: number, height: number) {
    this.imageBuffer = this.buffer.createImageData(width, height)
    this.particles = this.mapParticles()
    this.repelTarget = [width * 0.5, height * 0.5]
  }

  protected draw() {
    const [width, height] = this.canvasSize

    this.update()

    this.buffer.clearRect(0, 0, width, height)
    this.clear(0, 0, width, height)

    this.drawParticles()
    this.composite()
  }
}

// oxlint-disable-next-line no-new
new ParticleGrid()

/// <reference lib="webworker" />

import { Attributes } from './Attributes'
import { angle, dist, lerp } from './utils'

type ParticleGridColorMessage = {
  color: [number, number, number]
  type: 'color'
}
type ParticleGridStartMessage = {
  canvas: OffscreenCanvas
  color: ParticleGridColorMessage['color']
  size: [number, number]
  type: 'start'
}
type ParticleGridResizeMessage = {
  height: number
  type: 'resize'
  width: number
}
type ParticleGridStopMessage = {
  type: 'stop'
}

type MouseEnterMessage = {
  type: 'mouseenter'
  x: number
  y: number
}
type MouseMoveMessage = {
  type: 'mousemove'
  x: number
  y: number
}
type MouseLeaveMessage = {
  type: 'mouseleave'
}

type ParticleGridMessage =
  | ParticleGridColorMessage
  | ParticleGridStartMessage
  | ParticleGridResizeMessage
  | ParticleGridStopMessage
  | MouseEnterMessage
  | MouseMoveMessage
  | MouseLeaveMessage

export class ParticleGrid {
  mouseEntered = false

  private ctx: OffscreenCanvasRenderingContext2D
  private buffer: OffscreenCanvasRenderingContext2D
  private imageBuffer: ImageData
  private particles: Attributes
  private frameId: number = -1
  private mouse: [number, number] = [0, 0]
  private repelTarget: [number, number] = [0, 0]
  private mouseLerpAmt = 0.25
  private repelThreshold = 60
  private positionLerpAmt = 0.25
  private velocityLerpAmt = 0.1
  private color: [number, number, number, number] = [0, 0, 0, 255]

  constructor(canvas: OffscreenCanvas) {
    this.ctx = canvas.getContext('2d')!
    this.buffer = new OffscreenCanvas(
      this.ctx.canvas.width,
      this.ctx.canvas.height,
    ).getContext('2d')!
    this.imageBuffer = this.buffer.createImageData(...this.canvasSize)
    this.mouse = [canvas.height * 0.5, canvas.width * 0.5]
    this.repelTarget = [canvas.height * 0.5, canvas.width * 0.5]
    this.particles = this.mapParticles()
  }

  get canvasSize(): [number, number] {
    return [this.ctx.canvas.width, this.ctx.canvas.height]
  }

  get isRunning() {
    return this.frameId !== -1
  }

  setColor([r, g, b]: [number, number, number]) {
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

    const particles = new Attributes(grid.length / 6, [
      'x',
      'y',
      'vx',
      'vy',
      'bx',
      'by',
    ])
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
  ) {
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
      const px = x! | 0
      const py = y! | 0

      if (!this.outOfBounds(px, py)) {
        data.set(this.color, 4 * (px + py * width))
      }

      return [...this.updatePixelCoords(x!, y!, vx!, vy!, bx!, by!), bx!, by!]
    })

    this.buffer.putImageData(this.imageBuffer, 0, 0)
  }

  private composite() {
    this.ctx.save()

    this.ctx.filter = 'blur(4px) saturate(200%)'
    this.ctx.drawImage(this.buffer.canvas, 0, 0)

    this.ctx.filter = 'blur(0)'
    this.ctx.globalCompositeOperation = 'lighter'
    this.ctx.drawImage(this.buffer.canvas, 0, 0)

    this.ctx.restore()
  }

  private animate = () => {
    this.frameId = requestAnimationFrame(this.animate)

    try {
      const [width, height] = this.canvasSize

      this.update()

      this.buffer.clearRect(0, 0, width, height)
      this.ctx.clearRect(0, 0, width, height)

      this.ctx.fillStyle = 'black'
      this.ctx.fillRect(0, 0, width, height)

      this.drawParticles()
      this.composite()
    } catch (e) {
      console.error(e)

      this.stop()
    }
  }

  mouseenter(x: number, y: number) {
    this.mouseEntered = true
    this.mouse = [x, y]
  }

  mousemove(x: number, y: number) {
    this.mouse = [x, y]
  }

  resize(width: number, height: number) {
    this.buffer.canvas.height = height
    this.buffer.canvas.width = width

    this.ctx.canvas.height = height
    this.ctx.canvas.width = width

    this.imageBuffer = this.buffer.createImageData(width, height)
    this.particles = this.mapParticles()
  }

  start() {
    if (!this.isRunning) {
      this.animate()
    }
  }

  stop() {
    cancelAnimationFrame(this.frameId)

    this.frameId = -1
  }

  destroy() {
    this.stop()
  }
}

let particleGrid: ParticleGrid

const start = ({ canvas, color, size }: ParticleGridStartMessage) => {
  particleGrid = new ParticleGrid(canvas)
  particleGrid.resize(...size)
  particleGrid.setColor(color)

  particleGrid.start()
}

addEventListener('message', (e: MessageEvent<ParticleGridMessage>) => {
  if (e.data.type === 'start') {
    start(e.data)
  }
  if (e.data.type === 'color') {
    particleGrid.setColor(e.data.color)
  }
  if (e.data.type === 'resize') {
    particleGrid.resize(e.data.width, e.data.height)
  }
  if (e.data.type === 'stop') {
    particleGrid.stop()
  }
  if (e.data.type === 'mouseenter') {
    particleGrid.mouseenter(e.data.x, e.data.y)
  }
  if (e.data.type === 'mousemove') {
    particleGrid.mousemove(e.data.x, e.data.y)
  }
  if (e.data.type === 'mouseleave') {
    particleGrid.mouseEntered = false
  }
})

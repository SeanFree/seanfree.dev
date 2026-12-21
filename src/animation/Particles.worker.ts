/// <reference lib="webworker" />

import { createNoise4D } from 'simplex-noise'

import { Attributes } from './Attributes'
import {
  Canvas2DWorker,
  type CanvasCreateMessage,
  type CanvasMessage,
  type WorkerMessage,
} from './Canvas2DWorker'
import { fadeInOut, angle, lerp, dist, rand } from './utils'

type ParticlesColors = {
  primary: [number, number, number]
  secondary: [number, number, number]
}

type ShiftDirection = 'up' | 'down' | 'left' | 'right'

type ParticlesCreateMessage = Required<
  WorkerMessage<
    'create',
    CanvasCreateMessage['payload'] & {
      colors: ParticlesColors
      count: number
    }
  >
>
type ParticlesColorMessage = Required<WorkerMessage<'color', ParticlesColors>>
type ParticlesShiftMessage = Required<
  WorkerMessage<'shift', { direction: ShiftDirection }>
>
type MouseEnterMessage = Required<
  WorkerMessage<'mouseenter', { x: number; y: number }>
>
type MouseMoveMessage = Required<
  WorkerMessage<'mousemove', { x: number; y: number }>
>
type MouseLeaveMessage = WorkerMessage<'mouseleave'>

export type ParticlesMessage =
  | Exclude<CanvasMessage, CanvasCreateMessage>
  | ParticlesCreateMessage
  | ParticlesColorMessage
  | ParticlesShiftMessage
  | MouseEnterMessage
  | MouseMoveMessage
  | MouseLeaveMessage

const particleKeys = ['x', 'y', 'r', 'vx', 'vy', 'mv', 'h', 's', 'l', 't', 'd']

const shiftVectors: Record<ShiftDirection, [number, number]> = {
  down: [0, 20],
  left: [-20, 0],
  right: [20, 0],
  up: [0, -20],
}

class Particles extends Canvas2DWorker {
  mouseEntered = false

  private buffer = new OffscreenCanvas(1, 1).getContext('2d')!
  private values = new Attributes(0, particleKeys)
  private noise4D = createNoise4D()
  private tick: number = 0
  private globalMovement: [number, number] = [0, 0]
  private mouse: [number, number] = [0, 0]
  private repelTarget: [number, number] = [0, 0]
  private renderPadding = 100
  private repelThreshold = 200
  private primaryColor: [number, number, number] = [0, 0, 0]
  private secondaryColor: [number, number, number] = [0, 0, 0]

  constructor() {
    super()

    addEventListener('message', ({ data }: MessageEvent<ParticlesMessage>) => {
      switch (data.type) {
        case 'create':
          this.init(data.payload)
          break
        case 'color':
          this.setColors(data.payload)
          break
        case 'shift':
          this.globalMovement = [...shiftVectors[data.payload.direction]]
          break
        case 'mouseenter':
          this.mouseenter(data.payload.x, data.payload.y)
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
    })
  }

  private init({ colors, count }: ParticlesCreateMessage['payload']) {
    this.setColors(colors)
    this.values = new Attributes(count, particleKeys)
    this.values.map(() => this.getParticle())
  }

  private setColors({ primary, secondary }: ParticlesColors) {
    this.primaryColor = primary
    this.secondaryColor = secondary
  }

  private mouseenter(x: number, y: number) {
    this.mouseEntered = true
    this.repelTarget = [x, y]
    this.mouse = [x, y]
  }

  private getParticle() {
    const isPrimary = !!Math.round(rand(2))

    const [h, s, l] = isPrimary ? this.primaryColor : this.secondaryColor

    const [width, height] = this.canvasSize

    const r = 2 + rand(6)

    return [
      -this.renderPadding + rand(width + this.renderPadding * 2), // x
      height * 0.5 + (150 - rand(300)), // y
      r,
      0, // vx
      0, // vy
      r * 2, // mv
      h,
      s,
      l,
      0, // t
      300 + rand(1200), // d
    ]
  }

  protected onResize(width: number, height: number) {
    this.buffer.canvas.width = width
    this.buffer.canvas.height = height
  }

  private composite(filters: string[]) {
    const ctx = this.context

    ctx.save()
    for (const filter of filters) {
      ctx.filter = filter
      ctx.drawImage(this.buffer.canvas, 0, 0, ...this.canvasSize)
    }
    ctx.restore()
  }

  protected draw() {
    this.tick++

    const [width, height] = this.canvasSize

    let [gx, gy] = this.globalMovement

    this.clear(0, 0, width, height)
    this.buffer.clearRect(0, 0, width, height)

    if (this.mouseEntered) {
      this.repelTarget[0] = lerp(this.repelTarget[0], this.mouse[0], 0.05)
      this.repelTarget[1] = lerp(this.repelTarget[1], this.mouse[1], 0.05)
    }

    this.values.map(([x, y, r, vx, vy, mv, h, s, l, t, d]) => {
      // reset if out of render bounds
      if (
        x! > width + this.renderPadding ||
        x! < -this.renderPadding ||
        y! < -this.renderPadding ||
        y! > height + this.renderPadding ||
        t!++ > d!
      ) {
        return this.getParticle()
      }

      // draw the circle
      this.buffer.strokeStyle = `hsla(${h}, ${s}%, ${l}%, ${fadeInOut(t!, d!) * 0.75})`
      this.buffer.beginPath()
      this.buffer.arc(x!, y!, r!, 0, 2 * Math.PI)
      this.buffer.closePath()
      this.buffer.stroke()

      // noise value for particle position converted to radians
      // x, y, and tick are scaled down arbitrarily for wider movement paths
      const n =
        this.noise4D(x! * 0.0005, y! * 0.0005, r! * 0.05, this.tick * 0.00025) *
        Math.PI *
        2

      // interpolate the current velocity to the computed velocity
      vx = lerp(vx!, Math.cos(n) * mv! + r! * gx, 0.025)
      vy = lerp(vy!, Math.sin(n) * mv! + r! * gy, 0.025)

      const dp = dist(x!, y!, ...this.repelTarget)

      if (this.mouseEntered && dp < this.repelThreshold) {
        const mvn = (1 - dp / this.repelThreshold) * mv!
        const theta = angle(x!, y!, ...this.repelTarget)
        // interpolate velocity away from user position
        vx = lerp(vx!, vx! - Math.cos(theta) * mvn, 0.5)
        vy = lerp(vy!, vy! - Math.sin(theta) * mvn, 0.5)
      }

      // interpolate the the current position to the updated position + velocity
      x = lerp(x!, x! + vx, 0.015)
      y = lerp(y!, y! + vy, 0.015)

      return [x!, y!, r!, vx!, vy!, mv!, h!, s!, l!, t!, d!]
    })

    gx = lerp(gx, 0, 0.02)
    gy = lerp(gy, 0, 0.02)

    this.globalMovement = [gx, gy]

    this.composite(['blur(3px)', 'blur(6px) brightness(150%)', 'lighter'])
  }
}

// oxlint-disable-next-line no-new
new Particles()

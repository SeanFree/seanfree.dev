/// <reference lib="webworker" />

import { Attributes } from './Attributes'
import {
  Canvas2DWorker,
  type CanvasCreateMessage,
  type CanvasMessage,
  type WorkerMessage,
} from './Canvas2DWorker'
import { fadeInOut, rand, randBetween, randSigned, toRadians } from './utils'

export interface PipelineOptions {
  baseHue: number
}

type PipelineCreateMessage = Required<
  WorkerMessage<
    'create',
    CanvasCreateMessage['payload'] & {
      baseHue: number
      reducedMotion: boolean
    }
  >
>

type PipelineHueMessage = Required<
  WorkerMessage<
    'hue',
    {
      baseHue: number
    }
  >
>

type PipelineResetMessage = WorkerMessage<'reset'>

export type PipelineMessage =
  | Exclude<CanvasMessage, CanvasCreateMessage>
  | PipelineCreateMessage
  | PipelineHueMessage
  | PipelineResetMessage

const particleKeys = [
  'x',
  'y',
  'v',
  'a',
  'r',
  't',
  'd',
  'tr',
  'h',
  's',
  'l',
] as const

export class Pipeline extends Canvas2DWorker {
  private particleCount = 100
  private particles = new Attributes(this.particleCount, particleKeys)
  private branchCount = 6
  private baseHue = 0
  private reducedMotion = false

  constructor() {
    super()

    addEventListener('message', ({ data }: MessageEvent<PipelineMessage>) => {
      switch (data.type) {
        case 'create':
          this.baseHue = data.payload.baseHue
          this.reducedMotion = data.payload.reducedMotion
          this.restart()
          break
        case 'hue':
          this.baseHue = data.payload.baseHue
          this.restart()
          break
        case 'reset':
          this.restart()
          break
        default:
          break
      }
    })
  }

  private restart() {
    this.branchCount = Math.round(randBetween(4, 6))
    this.clear(0, 0, ...this.canvasSize)
    this.resetParticles()

    if (this.reducedMotion) {
      while (this.step() > 0);
    } else {
      this.start()
    }
  }

  private resetParticles() {
    const [width, height] = this.canvasSize

    this.particles.map((_, i) => [
      0.5 * width + randSigned(width * 0.25), // x
      0.5 * height + randSigned(height * 0.25), // y
      rand(0.5) + 0.1, // velocity
      toRadians(Math.floor(rand(this.branchCount)) * (360 / this.branchCount)), // angle
      rand(2) + 2, // radius
      0, // time
      rand(800) + 200, // duration
      Math.round(rand(50)) + 100, // turn rate
      randSigned(10) + this.baseHue, // hue
      (i / this.particleCount) * 50 + 20, // saturation
      (i / this.particleCount) * 30 + 20, // lightness
    ])
  }

  private step() {
    let liveCount = 0

    this.particles.map(([x, y, v, a, r, t, d, tr, h, s, l]) => {
      if (t > d) return [x, y, v, a, r, t, d, tr, h, s, l]

      x += v * Math.cos(a)
      y += v * Math.sin(a)
      t++

      liveCount++

      if (t >= tr) {
        a += toRadians(Math.round(randSigned(1)) * (360 / this.branchCount))
        tr = t + Math.round(rand(50)) + 100
      }

      this.arc({
        radius: r,
        strokeColor: `hsla(${h}, ${s}%, ${l}%, ${fadeInOut(t, d) * 0.125})`,
        x: x,
        y: y,
      })

      return [x, y, v, a, r, t, d, tr, h, s, l]
    })

    return liveCount
  }

  protected draw() {
    if (this.step() === 0) this.pause()
  }
}

// oxlint-disable-next-line no-new
new Pipeline()

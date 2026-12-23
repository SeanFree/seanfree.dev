/// <reference lib="webworker" />

import { createNoise2D } from 'simplex-noise'

import { Attributes, type AttributeValues } from './Attributes'
import {
  Canvas2DWorker,
  type CanvasCreateMessage,
  type WorkerMessage,
} from './Canvas2DWorker'
import { fadeInOut, lerp, rand, randBetween, TAU } from './utils'

type RGB = [number, number, number]

export type AnomalyColorMessage = Required<
  WorkerMessage<
    'color',
    {
      clearColor: RGB
      strokeColor: RGB
    }
  >
>

export type AnomalyCreateMessage = Required<
  WorkerMessage<
    'create',
    CanvasCreateMessage['payload'] & {
      clearColor: RGB
      reducedMotion: boolean
      strokeColor: RGB
    }
  >
>

export type AnomalyMessage = AnomalyColorMessage | AnomalyCreateMessage

const particleKeys = ['x', 'y', 'vx', 'vy', 'l', 'ttl'] as const

export class Anomaly extends Canvas2DWorker {
  private particleCount = 100
  private particles = new Attributes(this.particleCount, particleKeys)
  private noise2D = createNoise2D()
  private clearColor: RGB = [0, 0, 0]
  private strokeColor: RGB = [1, 1, 1]
  private reducedMotion = false

  constructor() {
    super()

    addEventListener('message', ({ data }: MessageEvent<AnomalyMessage>) => {
      switch (data.type) {
        case 'color':
          this.restart(data.payload)
          break
        case 'create':
          this.reducedMotion = data.payload.reducedMotion
          this.restart(data.payload)
          break
        default:
          break
      }
    })
  }

  private getDirection(x: number, y: number) {
    return (1 - this.noise2D(x * 0.005, y * 0.005) * 2) * TAU
  }

  private getParticle(): AttributeValues<typeof particleKeys> {
    const [width, height] = this.canvasSize

    const t = rand(TAU)
    const r = rand(40)
    const x = 0.5 * width + r * Math.cos(t)
    const y = 0.5 * height + r * Math.sin(t)
    const d = this.getDirection(x, y)
    const vx = Math.cos(d)
    const vy = Math.sin(d)
    const l = 0
    const ttl = randBetween(200, 500)

    return [x, y, vx, vy, l, ttl]
  }

  private restart({ clearColor, strokeColor }: AnomalyMessage['payload']) {
    this.noise2D = createNoise2D()
    this.clearColor = clearColor
    this.strokeColor = strokeColor

    this.fill({
      color: `rgb(${this.clearColor.join(',')})`,
      x1: 0,
      x2: this.canvasSize[0],
      y1: 0,
      y2: this.canvasSize[1],
    })
    this.particles.map(() => this.getParticle())

    if (this.reducedMotion) {
      while (this.step() > 0);
    } else {
      this.start()
    }
  }

  private step() {
    let liveCount = 0

    this.particles.map(([x, y, vx, vy, l, ttl]) => {
      if (l >= ttl) return [x, y, vx, vy, l, ttl]

      liveCount++

      const dl = fadeInOut(l, ttl)
      const a = 0.15 * dl
      const d = this.getDirection(x, y)
      vx += Math.cos(d)
      vy += Math.sin(d)
      x = lerp(x, x + vx, 0.015)
      y = lerp(y, y + vy, 0.015)
      l++

      this.arc({
        fillColor: `rgba(${this.clearColor.join(',')},${a})`,
        radius: 10 * dl,
        strokeColor: `rgba(${this.strokeColor.join(',')},${a})`,
        x,
        y,
      })

      return [x, y, vx, vy, l, ttl]
    })

    return liveCount
  }

  protected draw() {
    if (this.step() === 0) this.pause()
  }
}

// oxlint-disable-next-line no-new
new Anomaly()

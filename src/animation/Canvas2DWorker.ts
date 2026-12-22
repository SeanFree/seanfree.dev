/// <reference lib="webworker" />

import { TAU } from './utils'

export type WorkerMessage<
  T extends string,
  D extends Record<string | number, unknown> = never,
> = {
  payload?: D
  type: T
}

export type CanvasCreateMessage = Required<
  WorkerMessage<
    'create',
    {
      canvas: OffscreenCanvas
      size: [number, number]
    }
  >
>
export type CanvasStartMessage = WorkerMessage<'start'>
export type CanvasPauseMessage = WorkerMessage<'pause'>
export type CanvasResizeMessage = Required<
  WorkerMessage<
    'resize',
    {
      height: number
      width: number
    }
  >
>

export type FillColor = CanvasFillStrokeStyles['fillStyle']

export type StrokeColor = CanvasFillStrokeStyles['strokeStyle']

export type DrawOptions = {
  buffer?: boolean
  preserveContext?: boolean
}

export type SegmentsArgs = DrawOptions & {
  color: StrokeColor
  lineWidth: number
  points: [number, number][]
}

export type ArcArgs = DrawOptions & {
  counterClockwise?: boolean
  endAngle?: number
  fillColor?: FillColor
  lineWidth?: number
  radius: number
  startAngle?: number
  strokeColor?: StrokeColor
  x: number
  y: number
}

export type FillArgs = DrawOptions & {
  color: FillColor
  x1: number
  x2: number
  y1: number
  y2: number
}

export type CanvasWorkerOptions = {
  buffer?: boolean
  canvas?: OffscreenCanvas
  clearColor?: FillColor
}

export type CanvasMessage =
  | CanvasCreateMessage
  | CanvasStartMessage
  | CanvasPauseMessage
  | CanvasResizeMessage

export abstract class Canvas2DWorker {
  private frameId: number = -1

  protected buffer = new OffscreenCanvas(1, 1).getContext('2d')!
  protected ctx: OffscreenCanvasRenderingContext2D | null = null
  protected abstract draw(time: number): void

  readonly options: CanvasWorkerOptions = {}

  constructor(options?: CanvasWorkerOptions) {
    this.options = options ?? {}

    if (options?.canvas) this.ctx = options.canvas.getContext('2d')!

    addEventListener('message', this.onMessage)
  }

  get isRunning() {
    return this.frameId !== -1
  }

  get canvasSize(): [number, number] {
    const { height, width } = this.context.canvas

    return [width, height]
  }

  protected get context() {
    if (!this.ctx)
      throw new Error('Canvas2DWorker: ctx has not been initialized')

    return this.ctx
  }

  private onMessage = ({ data }: MessageEvent<CanvasMessage>) => {
    switch (data.type) {
      case 'create':
        this.create(data.payload)
        break
      case 'start':
        this.start()
        break
      case 'pause':
        this.pause()
        break
      case 'resize':
        this.resize(data.payload.width, data.payload.height)
        break
      default:
        break
    }
  }

  private create({ canvas, size }: CanvasCreateMessage['payload']) {
    this.ctx = canvas.getContext('2d')!
    this.resize(...size)
  }

  protected onResize(_width: number, _height: number) {}

  private run = (time: number) => {
    this.frameId = requestAnimationFrame(this.run)

    try {
      this.draw(time)
    } catch (e) {
      console.error(e)

      this.pause()
    }
  }

  resize(width: number, height: number) {
    const { canvas } = this.context
    const { canvas: bufferCanvas } = this.buffer

    canvas.width = bufferCanvas.width = width
    canvas.height = bufferCanvas.height = height

    this.onResize(width, height)
  }

  pause() {
    cancelAnimationFrame(this.frameId)

    this.frameId = -1
  }

  start() {
    if (!this.ctx)
      throw new Error('Canvas2DWorker: ctx has not been initialized')

    if (!this.isRunning) this.run(performance.now())
  }

  clear(x1: number, y1: number, x2: number, y2: number) {
    this.context.clearRect(x1, y1, x2, y2)

    if (this.options.clearColor) {
      this.fill({
        color: this.options.clearColor,
        preserveContext: true,
        x1,
        x2,
        y1,
        y2,
      })
    }
  }

  arc({
    buffer,
    counterClockwise,
    endAngle = TAU,
    fillColor,
    lineWidth,
    preserveContext,
    radius,
    startAngle = 0,
    strokeColor,
    x,
    y,
  }: ArcArgs) {
    const ctx = buffer ? this.buffer : this.context

    if (preserveContext) ctx.save()

    if (!fillColor && !strokeColor)
      console.warn('Canvas2DWorker: no stroke or fill color provided for arc()')

    ctx.beginPath()

    ctx.arc(x, y, radius, startAngle, endAngle, counterClockwise)

    if (fillColor) {
      ctx.fillStyle = fillColor
      ctx.fill()
    }
    if (lineWidth) ctx.lineWidth = lineWidth
    if (strokeColor) {
      ctx.strokeStyle = strokeColor
      ctx.stroke()
    }

    ctx.closePath()

    if (preserveContext) ctx.restore()
  }

  fill({ buffer, color, preserveContext, x1, x2, y1, y2 }: FillArgs) {
    const ctx = buffer ? this.buffer : this.context

    if (preserveContext) ctx.save()

    ctx.fillStyle = color
    ctx.fillRect(x1, y1, x2, y2)

    if (preserveContext) ctx.restore()
  }

  segments({
    buffer,
    color,
    lineWidth,
    points,
    preserveContext,
  }: SegmentsArgs) {
    const ctx = buffer ? this.buffer : this.context

    if (preserveContext) ctx.save()

    ctx.lineWidth = lineWidth
    ctx.strokeStyle = color
    ctx.beginPath()

    points.forEach(([x, y], i) => {
      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })

    ctx.stroke()

    if (preserveContext) ctx.restore()
  }
}

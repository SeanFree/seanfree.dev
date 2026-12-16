import ramps from '@/styles/color/ramps.css?raw'

export const rampLevels = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const

export type RampLevel = (typeof rampLevels)[number]

export type Ramp = {
  [key in RampLevel]: string
}

export const readVars = (src: string) =>
  [...src.matchAll(/(--[\w\d-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => ({
    name,
    value: value!.trim(),
  }))

export const rampVars = readVars(ramps)

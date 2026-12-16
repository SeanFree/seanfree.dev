import type { ColorValue } from './ramps'

export const RAMP_LEVELS = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const

export type RampLevel = (typeof RAMP_LEVELS)[number]
export type RampName =
  | 'flare-red'
  | 'thermite-orange'
  | 'voltage-yellow'
  | 'acid-green'
  | 'isotope-green'
  | 'coolant-cyan'
  | 'electric-blue'
  | 'ion-indigo'
  | 'ultra-violet'
  | 'slate'
  | 'stone'
  | 'cinder'

export const SHADE_LEVELS = [
  'softest',
  'softer',
  'soft',
  'DEFAULT',
  'strong',
  'stronger',
  'strongest',
] as const

export type ShadeLevel = (typeof SHADE_LEVELS)[number]
export type ShadeSteps = [
  RampLevel,
  RampLevel,
  RampLevel,
  RampLevel,
  RampLevel,
  RampLevel,
  RampLevel,
]
export type Shades = Record<ShadeLevel, string>

export const toShades = (
  ramp: Record<RampLevel, string>,
  steps: ShadeSteps,
): Shades => {
  const [softest, softer, soft, DEFAULT, strong, stronger, strongest] = steps

  return {
    softest: ramp[softest],
    softer: ramp[softer],
    soft: ramp[soft],
    DEFAULT: ramp[DEFAULT],
    strong: ramp[strong],
    stronger: ramp[stronger],
    strongest: ramp[strongest],
  }
}

export const CSS_FUNCTIONS = new Set([
  'oklch',
  'oklab',
  'lab',
  'lch',
  'hsl',
  'hwb',
])

export const toCss = ({ colorSpace, components, alpha, hex }: ColorValue) => {
  if (hex && colorSpace === 'srgb' && alpha === undefined) return hex

  const values = components.map((v) => v ?? 'none').join(' ')
  const withAlpha = alpha === undefined ? values : `${values} / ${alpha}`

  return CSS_FUNCTIONS.has(colorSpace)
    ? `${colorSpace}(${withAlpha})`
    : `color(${colorSpace} ${withAlpha})`
}

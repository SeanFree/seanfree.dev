import { createGlobalThemeContract } from '@vanilla-extract/css'
import {
  RAMP_LEVELS,
  SHADE_LEVELS,
  type RampName,
  type RampLevel,
  type ShadeLevel,
} from './utils'

type RampContract = Record<RampLevel, string>
type ShadesContract = Record<ShadeLevel, string>

const toVarName = (path: string[]) => `color-${path.join('-')}`

const toShadesContract = (name: string) =>
  Object.fromEntries(
    SHADE_LEVELS.map((shade) => [
      shade,
      toVarName([name].concat(shade === 'DEFAULT' ? [] : [shade])),
    ]),
  ) as ShadesContract

const toRampContract = (name: RampName) =>
  Object.fromEntries(
    RAMP_LEVELS.map((level) => [level, toVarName([name, String(level)])]),
  ) as RampContract

export const swatchContract = createGlobalThemeContract({
  black: 'color-black',
  white: 'color-white',
})

export const themeContract = createGlobalThemeContract({
  contrast: 'color-contrast',
  ground: 'color-ground',
  primary: toShadesContract('primary'),
  secondary: toShadesContract('secondary'),
  neutral: toShadesContract('neutral'),
})

export const statusContract = createGlobalThemeContract({
  danger: toShadesContract('danger'),
  warning: toShadesContract('warning'),
  success: toShadesContract('success'),
  info: toShadesContract('info'),
})

export const rampsContract = createGlobalThemeContract({
  'flare-red': toRampContract('flare-red'),
  'thermite-orange': toRampContract('thermite-orange'),
  'voltage-yellow': toRampContract('voltage-yellow'),
  'acid-green': toRampContract('acid-green'),
  'isotope-green': toRampContract('isotope-green'),
  'coolant-cyan': toRampContract('coolant-cyan'),
  'electric-blue': toRampContract('electric-blue'),
  'ion-indigo': toRampContract('ion-indigo'),
  'ultra-violet': toRampContract('ultra-violet'),
  slate: toRampContract('slate'),
  stone: toRampContract('stone'),
  cinder: toRampContract('cinder'),
})

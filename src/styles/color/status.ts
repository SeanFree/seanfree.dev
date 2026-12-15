import { rampsContract } from './contract.css'
import { toShades } from './utils'

export const status = {
  light: {
    danger: toShades(
      rampsContract['flare-red'],
      [50, 100, 200, 400, 500, 600, 700],
    ),
    warning: toShades(
      rampsContract['voltage-yellow'],
      [50, 100, 200, 400, 500, 600, 700],
    ),
    success: toShades(
      rampsContract['isotope-green'],
      [50, 100, 200, 400, 500, 600, 700],
    ),
    info: toShades(
      rampsContract['coolant-cyan'],
      [50, 100, 200, 400, 500, 600, 700],
    ),
  },
  dark: {
    danger: toShades(
      rampsContract['flare-red'],
      [950, 900, 800, 600, 500, 400, 300],
    ),
    warning: toShades(
      rampsContract['voltage-yellow'],
      [950, 900, 800, 600, 500, 400, 300],
    ),
    success: toShades(
      rampsContract['isotope-green'],
      [950, 900, 800, 600, 500, 400, 300],
    ),
    info: toShades(
      rampsContract['coolant-cyan'],
      [950, 900, 800, 600, 500, 400, 300],
    ),
  },
} as const

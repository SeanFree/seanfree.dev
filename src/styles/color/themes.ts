import { rampsContract, swatchContract } from './contract.css'
import { toShades } from './utils'

export const themes = {
  acid: {
    light: {
      contrast: swatchContract.black,
      ground: rampsContract.stone[50],
      neutral: toShades(
        rampsContract.stone,
        [50, 100, 200, 400, 600, 800, 950],
      ),
      primary: toShades(
        rampsContract['acid-green'],
        [50, 100, 200, 300, 400, 500, 600],
      ),
      secondary: toShades(
        rampsContract['ultra-violet'],
        [50, 100, 200, 300, 400, 500, 600],
      ),
    },
    dark: {
      contrast: swatchContract.white,
      ground: rampsContract.stone[950],
      neutral: toShades(
        rampsContract.stone,
        [950, 900, 800, 600, 400, 200, 50],
      ),
      primary: toShades(
        rampsContract['acid-green'],
        [700, 600, 500, 400, 300, 200, 100],
      ),
      secondary: toShades(
        rampsContract['ultra-violet'],
        [700, 600, 500, 400, 300, 200, 100],
      ),
    },
  },
  thermite: {
    light: {
      contrast: swatchContract.black,
      ground: rampsContract.cinder[50],
      neutral: toShades(
        rampsContract.cinder,
        [50, 100, 200, 400, 600, 800, 950],
      ),
      primary: toShades(
        rampsContract['thermite-orange'],
        [100, 200, 300, 400, 500, 600, 700],
      ),
      secondary: toShades(
        rampsContract['ion-indigo'],
        [50, 100, 200, 300, 400, 500, 600],
      ),
    },
    dark: {
      contrast: swatchContract.white,
      ground: rampsContract.cinder[950],
      neutral: toShades(
        rampsContract.cinder,
        [950, 900, 800, 600, 400, 200, 50],
      ),
      primary: toShades(
        rampsContract['thermite-orange'],
        [700, 600, 500, 400, 300, 200, 100],
      ),
      secondary: toShades(
        rampsContract['ion-indigo'],
        [700, 600, 500, 400, 300, 200, 100],
      ),
    },
  },
  voltage: {
    light: {
      contrast: swatchContract.black,
      ground: rampsContract.slate[50],
      neutral: toShades(
        rampsContract.slate,
        [50, 100, 200, 400, 600, 800, 950],
      ),
      primary: toShades(
        rampsContract['voltage-yellow'],
        [100, 200, 300, 400, 500, 600, 700],
      ),
      secondary: toShades(
        rampsContract['electric-blue'],
        [50, 100, 200, 300, 400, 500, 600],
      ),
    },
    dark: {
      contrast: swatchContract.white,
      ground: rampsContract.slate[950],
      neutral: toShades(
        rampsContract.slate,
        [950, 900, 800, 600, 400, 200, 50],
      ),
      primary: toShades(
        rampsContract['voltage-yellow'],
        [700, 600, 500, 400, 300, 200, 100],
      ),
      secondary: toShades(
        rampsContract['electric-blue'],
        [700, 600, 500, 400, 300, 200, 100],
      ),
    },
  },
} as const

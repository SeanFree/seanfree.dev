import type { ColorValueNormalized } from '@terrazzo/token-types'
import type { RampLevel, RampName } from './utils'

export type ColorValue = Pick<
  ColorValueNormalized,
  'colorSpace' | 'components' | 'hex'
> & {
  alpha?: number
}

export interface ColorRamp {
  name: RampName
  steps: Record<RampLevel, ColorValue>
}

export const flareRed = {
  name: 'flare-red',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.97, 0.018, 32],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.93, 0.045, 31],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.87, 0.088, 30],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.8, 0.144, 29],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.72, 0.217, 28],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.65, 0.291, 28],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.58, 0.261, 27],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.5, 0.225, 27],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.42, 0.188, 26],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.34, 0.152, 26],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.25, 0.112, 25],
    },
  },
} as const satisfies ColorRamp

export const thermiteOrange = {
  name: 'thermite-orange',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.97, 0.023, 62],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.94, 0.047, 60],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.89, 0.086, 57],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.83, 0.135, 54],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.77, 0.187, 51],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.71, 0.215, 48],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.64, 0.203, 45],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.56, 0.187, 42],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.47, 0.166, 39],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.38, 0.14, 37],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.28, 0.108, 35],
    },
  },
} as const satisfies ColorRamp

export const voltageYellow = {
  name: 'voltage-yellow',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.98, 0.062, 103],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.96, 0.121, 103],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.94, 0.166, 102],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.92, 0.205, 101],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.89, 0.209, 100],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.83, 0.194, 98],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.74, 0.172, 95],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.63, 0.145, 92],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.52, 0.12, 89],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.41, 0.095, 86],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.31, 0.072, 84],
    },
  },
} as const satisfies ColorRamp

export const acidGreen = {
  name: 'acid-green',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.9751, 0.099, 114],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.9357, 0.238, 114.7],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.8888, 0.228, 115.4],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.806, 0.208, 116.1],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.7031, 0.182, 116.8],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.6352, 0.166, 117.5],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.577, 0.152, 118.2],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.5086, 0.134, 118.9],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.4442, 0.118, 119.6],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.3909, 0.105, 120.3],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.2862, 0.077, 121],
    },
  },
} as const satisfies ColorRamp

export const isotopeGreen = {
  name: 'isotope-green',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.97, 0.051, 152],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.94, 0.108, 152],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.9, 0.194, 152],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.85, 0.304, 152],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.79, 0.276, 153],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.72, 0.252, 153],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.64, 0.219, 154],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.56, 0.188, 155],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.47, 0.154, 156],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.38, 0.122, 157],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.28, 0.089, 158],
    },
  },
} as const satisfies ColorRamp

export const coolantCyan = {
  name: 'coolant-cyan',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.97, 0.039, 200],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.94, 0.079, 200],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.9, 0.128, 201],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.85, 0.187, 202],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.79, 0.176, 203],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.72, 0.161, 205],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.64, 0.143, 207],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.56, 0.126, 209],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.47, 0.106, 211],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.38, 0.086, 213],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.28, 0.064, 215],
    },
  },
} as const satisfies ColorRamp

export const electricBlue = {
  name: 'electric-blue',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.97, 0.016, 260],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.9344, 0.035, 260],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.8824, 0.063, 260],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.8216, 0.097, 260],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.7543, 0.137, 260],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.6816, 0.182, 260],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.6045, 0.23, 260],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.5234, 0.23, 260],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.4388, 0.225, 260],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.3509, 0.18, 260],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.26, 0.134, 260],
    },
  },
} as const satisfies ColorRamp

export const ionIndigo = {
  name: 'ion-indigo',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.96, 0.02, 278],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.91, 0.047, 278],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.84, 0.085, 277],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.76, 0.132, 277],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.67, 0.186, 276],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.58, 0.243, 275],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.5, 0.297, 275],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.43, 0.267, 275],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.36, 0.224, 275],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.29, 0.179, 276],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.22, 0.136, 276],
    },
  },
} as const satisfies ColorRamp

export const ultraViolet = {
  name: 'ultra-violet',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.96, 0.025, 305],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.91, 0.059, 305],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.85, 0.1, 305],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.78, 0.15, 305],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.71, 0.203, 305],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.64, 0.258, 305],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.58, 0.307, 305],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.5, 0.267, 305],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.42, 0.224, 305],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.34, 0.182, 305],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.25, 0.134, 305],
    },
  },
} as const satisfies ColorRamp

export const slate = {
  name: 'slate',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.975, 0.002, 257],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.945, 0.005, 257],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.9, 0.01, 257],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.84, 0.015, 257],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.75, 0.019, 257],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.65, 0.019, 257],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.55, 0.017, 257],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.46, 0.015, 257],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.37, 0.012, 257],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.26, 0.009, 257],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.18, 0.006, 257],
    },
  },
} as const satisfies ColorRamp

export const stone = {
  name: 'stone',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.975, 0.001, 60],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.945, 0.003, 60],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.9, 0.006, 60],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.84, 0.008, 60],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.75, 0.01, 60],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.65, 0.01, 60],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.55, 0.009, 60],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.46, 0.008, 60],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.37, 0.007, 60],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.26, 0.005, 60],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.18, 0.003, 60],
    },
  },
} as const satisfies ColorRamp

export const cinder = {
  name: 'cinder',
  steps: {
    50: {
      colorSpace: 'oklch',
      components: [0.985, 0.003, 65],
    },
    100: {
      colorSpace: 'oklch',
      components: [0.97, 0.005, 65],
    },
    200: {
      colorSpace: 'oklch',
      components: [0.922, 0.008, 65],
    },
    300: {
      colorSpace: 'oklch',
      components: [0.87, 0.011, 65],
    },
    400: {
      colorSpace: 'oklch',
      components: [0.708, 0.018, 65],
    },
    500: {
      colorSpace: 'oklch',
      components: [0.556, 0.022, 65],
    },
    600: {
      colorSpace: 'oklch',
      components: [0.439, 0.02, 65],
    },
    700: {
      colorSpace: 'oklch',
      components: [0.371, 0.018, 65],
    },
    800: {
      colorSpace: 'oklch',
      components: [0.269, 0.014, 65],
    },
    900: {
      colorSpace: 'oklch',
      components: [0.205, 0.011, 65],
    },
    950: {
      colorSpace: 'oklch',
      components: [0.145, 0.008, 65],
    },
  },
} as const satisfies ColorRamp

export const ramps = [
  flareRed,
  thermiteOrange,
  voltageYellow,
  acidGreen,
  isotopeGreen,
  coolantCyan,
  electricBlue,
  ionIndigo,
  ultraViolet,
  slate,
  stone,
  cinder,
] as const

export const black = {
  colorSpace: 'srgb',
  components: [0, 0, 0],
  hex: '#000000',
} as const satisfies ColorValue

export const white = {
  colorSpace: 'srgb',
  components: [1, 1, 1],
  hex: '#ffffff',
} as const satisfies ColorValue

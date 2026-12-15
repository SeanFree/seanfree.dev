import { createGlobalThemeContract } from '@vanilla-extract/css'
import { ramps } from './color/ramps'

type ContractRamp = (typeof ramps)[number]

type ContractRamps = {
  [R in ContractRamp as R['name']]: { [S in keyof R['steps']]: null }
}

const shades = {
  softest: null,
  softer: null,
  soft: null,
  DEFAULT: null,
  strong: null,
  stronger: null,
  strongest: null,
}

export const contractRamps = Object.fromEntries(
  ramps.map(({ name, steps }) => [
    name,
    Object.fromEntries(Object.keys(steps).map((step) => [step, null])),
  ]),
) as ContractRamps

export const contract = createGlobalThemeContract(
  {
    color: {
      contrast: null,
      ground: null,
      primary: shades,
      secondary: shades,
      neutral: shades,
      info: shades,
      danger: shades,
      warning: shades,
      success: shades,
      ...contractRamps,
    },
    font: {
      display: null,
      sans: null,
      mono: null,
      wildcard: null,
    },
    gutter: {
      xs: null,
      sm: null,
      md: null,
      lg: null,
      xl: null,
    },
    motion: {
      faster: null,
      fast: null,
      base: null,
      slow: null,
      slower: null,
    },
  },
  (_, path) => path.filter((p) => p !== 'DEFAULT').join('-'),
)

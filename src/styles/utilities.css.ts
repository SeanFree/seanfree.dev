import { globalStyle, styleVariants } from '@vanilla-extract/css'
import { statusContract, themeContract } from './color/contract.css'
import { palette, withLayer } from './utils'
import { utilities } from './layers.css'

globalStyle(
  '.container',
  withLayer(utilities, {
    marginInline: 'auto',
    maxWidth: '90rem',
  }),
)

globalStyle(
  '.focus-ring:focus-visible',
  withLayer(utilities, {
    outline: `3px solid ${statusContract.info.strong}`,
  }),
)

const scrollbar = {
  scrollbarColor: `${themeContract.neutral.soft} transparent`,
  scrollbarWidth: 'thin',
} as const

globalStyle(
  '.scroll-x',
  withLayer(utilities, {
    ...scrollbar,
    overflowX: 'auto',
  }),
)

globalStyle(
  '.scroll-y',
  withLayer(utilities, {
    ...scrollbar,
    overflowY: 'auto',
  }),
)

globalStyle(
  '.scroll-xy',
  withLayer(utilities, {
    ...scrollbar,
    overflow: 'auto',
  }),
)

export const hazardTape = styleVariants(palette, (color) =>
  withLayer(utilities, {
    background: `repeating-linear-gradient(
    45deg,
    ${themeContract.ground} 0 8px,
    ${color} 8px 16px
  )`,
  }),
)

export const textColor = styleVariants(palette, (color) =>
  withLayer(utilities, {
    color,
  }),
)

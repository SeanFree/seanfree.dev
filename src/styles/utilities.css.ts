import { globalStyle, styleVariants } from '@vanilla-extract/css'
import { statusContract, themeContract } from './color/contract.css'
import { palette, inLayer } from './utils'
import { utilities } from './layers.css'

globalStyle(
  '.container',
  inLayer(utilities, {
    marginInline: 'auto',
    maxWidth: '90rem',
  }),
)

globalStyle(
  '.focus-ring:focus-visible',
  inLayer(utilities, {
    outline: `3px solid ${statusContract.info.strong}`,
  }),
)

const scrollbar = {
  scrollbarColor: `${themeContract.neutral.soft} transparent`,
  scrollbarWidth: 'thin',
} as const

globalStyle(
  '.scroll-x',
  inLayer(utilities, {
    ...scrollbar,
    overflowX: 'auto',
  }),
)

globalStyle(
  '.scroll-y',
  inLayer(utilities, {
    ...scrollbar,
    overflowY: 'auto',
  }),
)

globalStyle(
  '.scroll-xy',
  inLayer(utilities, {
    ...scrollbar,
    overflow: 'auto',
  }),
)

export const hazardTape = styleVariants(palette, (color) =>
  inLayer(utilities, {
    background: `repeating-linear-gradient(
    45deg,
    ${themeContract.ground} 0 8px,
    ${color} 8px 16px
  )`,
  }),
)

export const textColor = styleVariants(palette, (color) =>
  inLayer(utilities, {
    color,
  }),
)

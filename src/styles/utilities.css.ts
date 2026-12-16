import { globalStyle } from '@vanilla-extract/css'
import { statusContract, themeContract } from './color/contract.css'
import { inLayer } from './utils'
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

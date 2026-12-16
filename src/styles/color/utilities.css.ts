import { styleVariants } from '@vanilla-extract/css'
import { palette } from './palette'
import { inLayer } from '../utils'
import { utilities } from '../layers.css'
import { themeContract } from './contract.css'

export const hazardTape = styleVariants(
  palette,
  (color) =>
    inLayer(utilities, {
      background: `repeating-linear-gradient(
    45deg,
    ${themeContract.ground} 0 8px,
    ${color} 8px 16px
  )`,
    }),
  'hazard-tape',
)

export const textColor = styleVariants(
  palette,
  (color) =>
    inLayer(utilities, {
      color,
    }),
  'text',
)

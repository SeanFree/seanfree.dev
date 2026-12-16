import { globalStyle } from '@vanilla-extract/css'
import { inLayer } from '../utils'
import { utilities } from '../layers.css'

const displayTypes = [
  'block',
  'contents',
  'flex',
  'grid',
  'inline',
  'inline-block',
  'inline-flex',
  'inline-grid',
] as const

for (const displayType of displayTypes) {
  globalStyle(
    `.${displayType}`,
    inLayer(utilities, {
      display: displayType,
    }),
  )
}

globalStyle(
  '.hidden',
  inLayer(utilities, {
    display: 'none',
  }),
)

globalStyle(
  '.flex-col',
  inLayer(utilities, {
    flexDirection: 'column',
  }),
)

globalStyle(
  '.flex-col-reverse',
  inLayer(utilities, {
    flexDirection: 'column-reverse',
  }),
)

globalStyle(
  '.flex-row',
  inLayer(utilities, {
    flexDirection: 'row',
  }),
)

globalStyle(
  '.flex-row-reverse',
  inLayer(utilities, {
    flexDirection: 'row-reverse',
  }),
)

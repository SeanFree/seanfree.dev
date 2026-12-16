import { globalStyle } from '@vanilla-extract/css'
import { base } from './layers.css'
import { themeContract } from './color/contract.css'
import { typographyContract } from './typography/contract.css'
import { minWidth } from './media'
import { inLayer } from './utils'

globalStyle(
  'body',
  inLayer(base, {
    backgroundColor: themeContract.ground,
    color: themeContract.neutral.stronger,
    fontFamily: typographyContract.font.sans,
    fontSize: typographyContract.font.size.sm,
    '@media': {
      [minWidth.md]: {
        fontSize: typographyContract.font.size.md,
      },
    },
  }),
)

globalStyle(
  '::selection',
  inLayer(base, {
    backgroundColor: themeContract.secondary.softer,
  }),
)

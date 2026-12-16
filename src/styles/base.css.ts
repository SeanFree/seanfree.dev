import { globalStyle } from '@vanilla-extract/css'
import { base } from './layers.css'
import { themeContract } from './color/contract.css'
import { typographyContract } from './typography/contract.css'
import { minWidth } from './media'
import { withLayer } from './utils'

globalStyle(
  'body',
  withLayer(base, {
    backgroundColor: themeContract.ground,
    color: themeContract.neutral.strong,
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
  withLayer(base, {
    backgroundColor: themeContract.secondary.softer,
  }),
)

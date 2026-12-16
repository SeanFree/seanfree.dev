import { globalStyle, type StyleRule } from '@vanilla-extract/css'
import { withLayer } from './utils'
import { utilities } from './layers.css'
import { typographyContract } from './typography/contract.css'
import { minWidth } from './media'

globalStyle(
  '.font-display',
  withLayer(utilities, {
    fontFamily: typographyContract.font.display,
  }),
)

globalStyle(
  '.font-sans',
  withLayer(utilities, {
    fontFamily: typographyContract.font.sans,
  }),
)

globalStyle(
  '.font-mono',
  withLayer(utilities, {
    fontFamily: typographyContract.font.mono,
  }),
)

globalStyle(
  '.font-wildcard',
  withLayer(utilities, {
    fontFamily: typographyContract.font.wildcard,
  }),
)

const headingBase: StyleRule = {
  fontFamily: typographyContract.font.display,
  fontWeight: 600,
} as const

globalStyle(
  '.heading-display-lg',
  withLayer(utilities, {
    ...headingBase,
    fontSize: typographyContract.font.size['4xl'],
    '@media': {
      [minWidth.md]: {
        fontSize: typographyContract.font.size['5xl'],
      },
    },
  }),
)

globalStyle(
  '.heading-display',
  withLayer(utilities, {
    ...headingBase,
    fontSize: typographyContract.font.size['3xl'],
    '@media': {
      [minWidth.md]: {
        fontSize: typographyContract.font.size['4xl'],
      },
    },
  }),
)

globalStyle(
  '.heading-xl',
  withLayer(utilities, {
    ...headingBase,
    fontSize: typographyContract.font.size['2xl'],
    '@media': {
      [minWidth.md]: {
        fontSize: typographyContract.font.size['3xl'],
      },
    },
  }),
)

globalStyle(
  '.heading-lg',
  withLayer(utilities, {
    ...headingBase,
    fontSize: typographyContract.font.size['xl'],
    '@media': {
      [minWidth.md]: {
        fontSize: typographyContract.font.size['2xl'],
      },
    },
  }),
)

globalStyle(
  '.heading-md',
  withLayer(utilities, {
    ...headingBase,
    fontSize: typographyContract.font.size['lg'],
    '@media': {
      [minWidth.md]: {
        fontSize: typographyContract.font.size['xl'],
      },
    },
  }),
)

globalStyle(
  '.heading-sm',
  withLayer(utilities, {
    ...headingBase,
    fontSize: typographyContract.font.size['md'],
    '@media': {
      [minWidth.md]: {
        fontSize: typographyContract.font.size['lg'],
      },
    },
  }),
)

globalStyle(
  '.heading-xs',
  withLayer(utilities, {
    ...headingBase,
    fontSize: typographyContract.font.size['sm'],
    '@media': {
      [minWidth.md]: {
        fontSize: typographyContract.font.size['md'],
      },
    },
  }),
)

globalStyle(
  '.heading-2xs',
  withLayer(utilities, {
    ...headingBase,
    fontSize: typographyContract.font.size['xs'],
    '@media': {
      [minWidth.md]: {
        fontSize: typographyContract.font.size['sm'],
      },
    },
  }),
)

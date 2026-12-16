import { createSprinkles, defineProperties } from '@vanilla-extract/sprinkles'
import { spacingContract } from './layout/contract.css'
import { utilities } from './layers.css'

const layoutProperties = defineProperties({
  '@layer': utilities,
  properties: {
    gap: spacingContract.gutter,
    columnGap: spacingContract.gutter,
    rowGap: spacingContract.gutter,
    padding: spacingContract.gutter,
    paddingTop: spacingContract.gutter,
    paddingRight: spacingContract.gutter,
    paddingBottom: spacingContract.gutter,
    paddingLeft: spacingContract.gutter,
    margin: spacingContract.gutter,
    marginTop: spacingContract.gutter,
    marginRight: spacingContract.gutter,
    marginBottom: spacingContract.gutter,
    marginLeft: spacingContract.gutter,
  },
  shorthands: {
    gap: ['gap'],
    gapX: ['columnGap'],
    gapY: ['rowGap'],
    p: ['padding'],
    px: ['paddingLeft', 'paddingRight'],
    py: ['paddingTop', 'paddingBottom'],
    pt: ['paddingTop'],
    pr: ['paddingRight'],
    pb: ['paddingBottom'],
    pl: ['paddingLeft'],
    m: ['margin'],
    mx: ['marginLeft', 'marginRight'],
    my: ['marginTop', 'marginBottom'],
    mt: ['marginTop'],
    mr: ['marginRight'],
    mb: ['marginBottom'],
    ml: ['marginLeft'],
  },
})

// Borrowed from tailwind v3
const scale = [
  0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24,
  28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96,
] as const

const sizes = Object.fromEntries(
  scale.map((n) => [n, `calc(${spacingContract.size} * ${n})`]),
) as Record<(typeof scale)[number], string>

const sizeProperties = defineProperties({
  '@layer': utilities,
  properties: {
    height: sizes,
    width: sizes,
    minHeight: sizes,
    minWidth: sizes,
  },
  shorthands: {
    h: ['height'],
    w: ['width'],
    size: ['height', 'width'],
    minH: ['minHeight'],
    minW: ['minWidth'],
  },
})

export const sprinkles = createSprinkles(layoutProperties, sizeProperties)

export type Sprinkles = Parameters<typeof sprinkles>[0]

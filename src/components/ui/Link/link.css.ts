import { themeContract } from '@/styles/color/contract.css'
import { components } from '@/styles/layers.css'
import { spacingContract } from '@/styles/layout/contract.css'
import { typographyContract } from '@/styles/typography/contract.css'
import { transparentize, inLayer } from '@/styles/utils'
import { createVar } from '@vanilla-extract/css'
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'

const accent = createVar()

export const linkStyles = recipe(
  {
    base: [
      'focus-ring',
      inLayer(components, {
        alignItems: 'center',
        color: themeContract.contrast,
        display: 'inline-flex',
        fontFamily: typographyContract.font.mono,
        gap: spacingContract.gutter.sm,
        padding: `${spacingContract.gutter.md} ${spacingContract.gutter.lg}`,
        whiteSpace: 'nowrap',
        selectors: {
          '&:hover': {
            color: accent,
          },
        },
      }),
    ],
    variants: {
      variant: {
        ghost: inLayer(components, {
          selectors: {
            '&[data-active="true"]': {
              backgroundColor: accent,
              color: themeContract.ground,
            },
          },
        }),
        outline: inLayer(components, {
          border: `2px solid ${accent}`,
          color: accent,
          selectors: {
            '&:hover': {
              backgroundColor: transparentize(accent, 25),
            },
          },
        }),
        inline: inLayer(components, {
          padding: 0,
          selectors: {
            '&:hover': {
              color: accent,
              textDecoration: 'underline',
            },
          },
        }),
        marker: inLayer(components, {
          backgroundColor: themeContract.neutral.softest,
          borderLeft: `2px solid ${transparentize(accent, 50)}`,
          selectors: {
            '&:hover': {
              backgroundColor: themeContract.neutral.softer,
              color: themeContract.contrast,
            },
            '&[data-active="true"]': {
              backgroundColor: themeContract.neutral.softer,
              borderLeftColor: accent,
            },
          },
        }),
      },
      color: {
        primary: inLayer(components, {
          vars: { [accent]: themeContract.primary.strong },
        }),
        secondary: inLayer(components, {
          vars: { [accent]: themeContract.secondary.strong },
        }),
        neutral: inLayer(components, {
          vars: { [accent]: themeContract.neutral.strongest },
        }),
        'neutral-inverted': inLayer(components, {
          vars: { [accent]: themeContract.ground },
        }),
      },
    },
  },
  'link',
)

export type LinkVariants = NonNullable<RecipeVariants<typeof linkStyles>>

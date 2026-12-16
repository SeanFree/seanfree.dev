import { themeContract } from '@/styles/color/contract.css'
import { components } from '@/styles/layers.css'
import { spacingContract } from '@/styles/layout/contract.css'
import { typographyContract } from '@/styles/typography/contract.css'
import { transparentize, inLayer } from '@/styles/utils'
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'
import { accent, ghost, outline, withAccent } from '../accent.css'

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
        ghost,
        outline,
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
        primary: withAccent(themeContract.primary.strong),
        secondary: withAccent(themeContract.secondary.strong),
        neutral: withAccent(themeContract.neutral.strongest),
        'neutral-inverted': withAccent(themeContract.ground),
      },
    },
    defaultVariants: {
      color: 'secondary',
      variant: 'ghost',
    },
  },
  'link',
)

export type LinkVariants = NonNullable<RecipeVariants<typeof linkStyles>>

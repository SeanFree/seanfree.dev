import { statusContract, themeContract } from '@/styles/color/contract.css'
import { components } from '@/styles/layers.css'
import { spacingContract } from '@/styles/layout/contract.css'
import { typographyContract } from '@/styles/typography/contract.css'
import { inLayer, toRem, transparentize } from '@/styles/utils'
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'
import { accent, ghost, outline, withAccent } from '../accent.css'

export const buttonStyles = recipe(
  {
    base: [
      'focus-ring',
      inLayer(components, {
        alignItems: 'center',
        backgroundColor: 'transparent',
        border: 0,
        borderRadius: 0,
        color: themeContract.neutral.stronger,
        display: 'flex',
        fontWeight: 300,
      }),
    ],
    variants: {
      variant: {
        solid: inLayer(components, {
          backgroundColor: accent,
          color: themeContract.ground,
          selectors: {
            '&:active': {
              backgroundColor: transparentize(accent, 80),
            },
          },
        }),
        outline: [
          outline,
          inLayer(components, {
            selectors: {
              '&:active': {
                backgroundColor: transparentize(accent, 40),
              },
            },
          }),
        ],
        ghost: [
          ghost,
          inLayer(components, {
            selectors: {
              '&:active': {
                backgroundColor: transparentize(accent, 25),
              },
            },
          }),
        ],
      },
      color: {
        primary: withAccent(themeContract.primary.strong),
        secondary: withAccent(themeContract.secondary.strong),
        neutral: withAccent(themeContract.neutral.strongest),
        danger: withAccent(statusContract.danger.strong),
        success: withAccent(statusContract.success.strong),
        warning: withAccent(statusContract.warning.strong),
        info: withAccent(statusContract.info.strong),
        'neutral-inverted': withAccent(themeContract.ground),
      },
      size: {
        sm: inLayer(components, {
          fontSize: typographyContract.font.size.sm,
          gap: spacingContract.gutter.sm,
          padding: `${toRem(6)} ${toRem(12)}`,
        }),
        md: inLayer(components, {
          fontSize: typographyContract.font.size.md,
          gap: spacingContract.gutter.md,
          padding: `${toRem(8)} ${toRem(14)}`,
        }),
        lg: inLayer(components, {
          fontSize: typographyContract.font.size.lg,
          gap: spacingContract.gutter.lg,
          padding: `${toRem(10)} ${toRem(16)}`,
        }),
      },
      rounded: {
        true: inLayer(components, { borderRadius: '9999px' }),
      },
      // Equal padding on all sides
      iconOnly: {
        true: {},
      },
    },
    compoundVariants: [
      {
        variants: { size: 'sm', iconOnly: true },
        style: inLayer(components, { padding: toRem(6) }),
      },
      {
        variants: { size: 'md', iconOnly: true },
        style: inLayer(components, { padding: toRem(8) }),
      },
      {
        variants: { size: 'lg', iconOnly: true },
        style: inLayer(components, { padding: toRem(10) }),
      },
    ],
    defaultVariants: {
      variant: 'solid',
      color: 'primary',
      size: 'md',
    },
  },
  'button',
)

export type ButtonVariants = NonNullable<RecipeVariants<typeof buttonStyles>>

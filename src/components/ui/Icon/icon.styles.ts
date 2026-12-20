import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const iconStyles = tv({
  base: 'shrink-0',
  variants: {
    size: {
      sm: 'size-4',
      md: 'size-5',
      lg: 'size-6',
      xl: 'size-8',
      '2xl': 'size-10',
      '3xl': 'size-12',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type IconVariantProps = VariantProps<typeof iconStyles>

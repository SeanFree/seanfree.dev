import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const iconStyles = tv({
  base: 'shrink-0',
  defaultVariants: {
    size: 'md',
  },
  variants: {
    size: {
      '2xl': 'size-10',
      '3xl': 'size-12',
      lg: 'size-6',
      md: 'size-5',
      sm: 'size-4',
      xl: 'size-8',
    },
  },
})

export type IconVariantProps = VariantProps<typeof iconStyles>

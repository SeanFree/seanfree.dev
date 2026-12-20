import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const iconStyles = tv({
  base: 'shrink-0',
  variants: {
    size: {
      sm: 'size-3',
      md: 'size-4',
      lg: 'size-5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type IconVariantProps = VariantProps<typeof iconStyles>

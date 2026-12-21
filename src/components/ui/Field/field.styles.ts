import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const fieldStyles = tv({
  defaultVariants: {
    size: 'md',
  },
  slots: {
    description: 'text-neutral-strong',
    // an invalid field with no message renders an empty error
    error: 'font-mono text-danger-strong empty:hidden',
    help: 'text-neutral-strong',
    hint: 'font-mono text-neutral-strong',
    label: 'font-mono font-bold text-neutral-strongest',
    labelWrapper: 'flex items-baseline justify-between gap-2',
    required: 'text-danger-strong',
    root: 'flex flex-col gap-1.5',
  },
  variants: {
    size: {
      lg: {
        description: 'text-sm md:text-base',
        error: 'text-sm md:text-base',
        help: 'text-sm md:text-base',
        hint: 'text-sm md:text-base',
        label: 'text-base md:text-lg',
      },
      md: {
        description: 'text-xs md:text-sm',
        error: 'text-xs md:text-sm',
        help: 'text-xs md:text-sm',
        hint: 'text-xs md:text-sm',
        label: 'text-sm md:text-base',
      },
      sm: {
        description: 'text-xs',
        error: 'text-xs',
        help: 'text-xs',
        hint: 'text-xs',
        label: 'text-xs md:text-sm',
      },
    },
  },
})

export type FieldVariantProps = VariantProps<typeof fieldStyles>

import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const fieldStyles = tv({
  defaultVariants: {
    size: 'md',
  },
  slots: {
    description: 'text-muted',
    // an invalid field with no message renders an empty error
    error: 'font-mono text-danger-text empty:hidden',
    help: 'text-muted',
    hint: 'font-mono text-muted',
    label: 'font-mono font-bold text-accented',
    labelWrapper: 'flex items-baseline justify-between gap-2',
    required: 'text-danger-text',
    root: 'flex flex-col gap-1.5',
  },
  variants: {
    size: {
      lg: {
        description: 'body-md',
        error: 'body-md',
        help: 'body-md',
        hint: 'body-md',
        label: 'body-lg',
      },
      md: {
        description: 'body-sm',
        error: 'body-sm',
        help: 'body-sm',
        hint: 'body-sm',
        label: 'body-md',
      },
      sm: {
        description: 'text-xs',
        error: 'text-xs',
        help: 'text-xs',
        hint: 'text-xs',
        label: 'body-sm',
      },
    },
  },
})

export type FieldVariantProps = VariantProps<typeof fieldStyles>

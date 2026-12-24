import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const textareaStyles = tv({
  base: [
    'block min-w-32 resize-y font-mono text-neutral-strongest',
    'caret-(--textarea-accent) placeholder:text-neutral-strong',
    // Reka's FieldControl sets data-invalid inside an invalid Field
    'data-invalid:[--textarea-accent:var(--color-danger-strong)]',
    'state-layer-neutral-soft focus-ring',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  defaultVariants: {
    color: 'primary',
    size: 'md',
    variant: 'filled',
  },
  variants: {
    color: {
      danger: '[--textarea-accent:var(--color-danger-strong)]',
      info: '[--textarea-accent:var(--color-info-strong)]',
      neutral: '[--textarea-accent:var(--color-neutral-strong)]',
      primary: '[--textarea-accent:var(--color-primary-strong)]',
      secondary: '[--textarea-accent:var(--color-secondary-strong)]',
      success: '[--textarea-accent:var(--color-success-strong)]',
      warning: '[--textarea-accent:var(--color-warning-strong)]',
    },
    size: {
      lg: 'py-2.5 ps-4 pe-4 text-base md:text-lg',
      md: 'py-2 ps-3.5 pe-3.5 text-sm md:text-base',
      sm: 'py-1.5 ps-3 pe-3 text-xs md:text-sm',
    },
    variant: {
      filled: 'bg-neutral-soft',
      ghost: 'bg-transparent',
      outline: [
        'inset-ring-2 inset-ring-neutral-soft',
        'focus:inset-ring-(--textarea-accent)',
      ],
    },
  },
})

export type TextareaVariantProps = VariantProps<typeof textareaStyles>

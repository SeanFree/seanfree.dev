import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const textareaStyles = tv({
  base: [
    'block min-w-32 resize-y font-mono',
    'caret-(--textarea-text) placeholder:text-muted',
    // Reka's FieldControl sets data-invalid inside an invalid Field
    'data-invalid:[--textarea-accent:var(--color-danger-strong)]',
    'data-invalid:[--textarea-text:var(--text-color-danger)]',
    'state-layer-surface focus-ring',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  defaultVariants: {
    color: 'primary',
    size: 'md',
    variant: 'filled',
  },
  variants: {
    color: {
      danger: [
        '[--textarea-accent:var(--color-danger-strong)]',
        '[--textarea-text:var(--text-color-danger)]',
      ],
      info: [
        '[--textarea-accent:var(--color-info-strong)]',
        '[--textarea-text:var(--text-color-info)]',
      ],
      neutral: [
        '[--textarea-accent:var(--color-neutral-strong)]',
        '[--textarea-text:var(--color-neutral-strong)]',
      ],
      primary: [
        '[--textarea-accent:var(--color-primary-strong)]',
        '[--textarea-text:var(--text-color-primary)]',
      ],
      secondary: [
        '[--textarea-accent:var(--color-secondary-strong)]',
        '[--textarea-text:var(--text-color-secondary)]',
      ],
      success: [
        '[--textarea-accent:var(--color-success-strong)]',
        '[--textarea-text:var(--text-color-success)]',
      ],
      warning: [
        '[--textarea-accent:var(--color-warning-strong)]',
        '[--textarea-text:var(--text-color-warning)]',
      ],
    },
    size: {
      lg: 'py-2.5 ps-4 pe-4 body-lg',
      md: 'py-2 ps-3.5 pe-3.5 body-md',
      sm: 'py-1.5 ps-3 pe-3 body-sm',
    },
    variant: {
      filled: 'bg-surface-raised',
      ghost: 'bg-transparent',
      outline: [
        'inset-ring-2 inset-ring-neutral-softest',
        'focus:inset-ring-(--textarea-accent)',
      ],
    },
  },
})

export type TextareaVariantProps = VariantProps<typeof textareaStyles>

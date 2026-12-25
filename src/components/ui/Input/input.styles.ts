import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const inputStyles = tv({
  // compound variants merge after all variants, so this wins over size padding
  compoundVariants: [{ class: { base: 'pe-10' }, clearable: true }],
  defaultVariants: {
    clearable: false,
    color: 'primary',
    size: 'md',
    variant: 'filled',
  },
  slots: {
    base: [
      'min-w-32 font-mono',
      'caret-(--input-text) placeholder:text-muted',
      'data-invalid:[--input-accent:var(--color-danger-strong)]',
      'data-invalid:[--input-text:var(--text-color-danger)]',
      'state-layer-surface focus-ring',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
    clear: 'absolute inset-y-0 right-2 my-auto h-fit p-1!',
    root: 'relative inline-flex',
  },
  variants: {
    clearable: {
      true: {},
    },
    color: {
      danger: [
        '[--input-accent:var(--color-danger-strong)]',
        '[--input-text:var(--text-color-danger)]',
      ],
      info: [
        '[--input-accent:var(--color-info-strong)]',
        '[--input-text:var(--text-color-info)]',
      ],
      neutral: [
        '[--input-accent:var(--color-neutral-strong)]',
        '[--input-text:var(--color-neutral-strong)]',
      ],
      primary: [
        '[--input-accent:var(--color-primary-strong)]',
        '[--input-text:var(--text-color-primary)]',
      ],
      secondary: [
        '[--input-accent:var(--color-secondary-strong)]',
        '[--input-text:var(--text-color-secondary)]',
      ],
      success: [
        '[--input-accent:var(--color-success-strong)]',
        '[--input-text:var(--text-color-success)]',
      ],
      warning: [
        '[--input-accent:var(--color-warning-strong)]',
        '[--input-text:var(--text-color-warning)]',
      ],
    },
    size: {
      lg: { base: 'py-2.5 ps-4 pe-4 body-lg' },
      md: { base: 'py-2 ps-3.5 pe-3.5 body-md' },
      sm: { base: 'py-1.5 ps-3 pe-3 body-sm' },
    },
    variant: {
      filled: { base: 'bg-surface-raised' },
      ghost: { base: 'bg-transparent' },
      outline: {
        base: [
          'inset-ring-2 inset-ring-neutral-softest',
          'focus:inset-ring-(--input-accent)',
        ],
      },
    },
  },
})

export type InputVariantProps = VariantProps<typeof inputStyles>

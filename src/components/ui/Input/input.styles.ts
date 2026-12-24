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
      'min-w-32 font-mono text-neutral-strongest',
      'caret-(--input-accent) placeholder:text-neutral-strong',
      'data-invalid:[--input-accent:var(--color-danger-strong)]',
      'state-layer-neutral-soft focus-ring',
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
      danger: '[--input-accent:var(--color-danger-strong)]',
      info: '[--input-accent:var(--color-info-strong)]',
      neutral: '[--input-accent:var(--color-neutral-strong)]',
      primary: '[--input-accent:var(--color-primary-strong)]',
      secondary: '[--input-accent:var(--color-secondary-strong)]',
      success: '[--input-accent:var(--color-success-strong)]',
      warning: '[--input-accent:var(--color-warning-strong)]',
    },
    size: {
      lg: { base: 'py-2.5 ps-4 pe-4 text-base md:text-lg' },
      md: { base: 'py-2 ps-3.5 pe-3.5 text-sm md:text-base' },
      sm: { base: 'py-1.5 ps-3 pe-3 text-xs md:text-sm' },
    },
    variant: {
      filled: { base: 'bg-neutral-soft' },
      ghost: { base: 'bg-transparent' },
      outline: {
        base: [
          'inset-ring-2 inset-ring-neutral-soft',
          'focus:inset-ring-(--input-accent)',
        ],
      },
    },
  },
})

export type InputVariantProps = VariantProps<typeof inputStyles>

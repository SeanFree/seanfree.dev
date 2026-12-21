import type { VariantProps } from 'tailwind-variants'

import { tv } from 'tailwind-variants'

export const selectStyles = tv({
  defaultVariants: {
    clearable: false,
    color: 'primary',
    size: 'md',
    variant: 'filled',
  },
  slots: {
    base: 'text-neutral-strongest focus-ring',
    clear: 'absolute inset-y-0 right-8 my-auto h-fit p-1!',
    content: [
      `max-h-(--reka-select-content-available-height)
      min-w-(--reka-select-trigger-width)`,
      'z-50 overflow-hidden shadow-lg',
      'bg-neutral-soft',
    ],
    icon: [
      'text-(--select-accent)',
      `transition-transform group-data-[state=open]:rotate-180
      motion-reduce:transition-none`,
    ],
    item: [
      'flex items-center py-1.5 ps-2 pe-8 font-mono',
      `state-layer-(color:--select-accent) cursor-pointer outline-hidden
      select-none`,
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    itemIndicator: 'absolute right-2 text-(--select-accent)',
    itemText: 'truncate',
    root: 'relative inline-flex',
    trigger: [
      'group inline-flex min-w-32 items-center justify-between',
      'state-layer-neutral-soft',
      // Reka's SelectTrigger sets data-invalid inside an invalid Field
      'data-invalid:[--select-accent:var(--color-danger-strong)]',
      'cursor-pointer font-mono data-placeholder:text-neutral-strong',
      'focus-ring data-[state=open]:focus-ring',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
    value: 'truncate',
    viewport: 'p-1',
  },
  variants: {
    clearable: {
      true: { trigger: 'gap-10' },
    },
    color: {
      danger: '[--select-accent:var(--color-danger-strong)]',
      info: '[--select-accent:var(--color-info-strong)]',
      neutral: '[--select-accent:var(--color-neutral-strong)]',
      primary: '[--select-accent:var(--color-primary-strong)]',
      secondary: '[--select-accent:var(--color-secondary-strong)]',
      success: '[--select-accent:var(--color-success-strong)]',
      warning: '[--select-accent:var(--color-warning-strong)]',
    },
    size: {
      lg: {
        base: 'text-base md:text-lg',
        trigger: 'gap-3 py-2.5 ps-4 pe-2.5',
      },
      md: {
        base: 'text-sm md:text-base',
        trigger: 'gap-2 py-2 ps-3.5 pe-2',
      },
      sm: {
        base: 'text-xs md:text-sm',
        trigger: 'gap-1 py-1.5 ps-3 pe-1.5',
      },
    },
    variant: {
      filled: { trigger: 'bg-neutral-soft' },
      ghost: { trigger: 'bg-transparent' },
      outline: {
        trigger: [
          'inset-ring-2 inset-ring-neutral-soft',
          'data-[state=open]:inset-ring-(--select-accent)',
        ],
      },
    },
  },
})

export type SelectVariantProps = VariantProps<typeof selectStyles>

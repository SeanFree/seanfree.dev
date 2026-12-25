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
    base: 'focus-ring',
    clear: 'absolute inset-y-0 right-8 my-auto h-fit p-1!',
    content: [
      `max-h-(--reka-select-content-available-height)
      min-w-(--reka-select-trigger-width)`,
      'z-popover overflow-hidden shadow-lg',
      'bg-surface-raised',
    ],
    icon: [
      'text-(--select-text)',
      `transition-transform group-data-[state=open]:rotate-180
      motion-reduce:transition-none`,
    ],
    item: [
      'flex items-center py-1.5 ps-2 pe-8 font-mono',
      `state-layer-(color:--select-accent) cursor-pointer outline-hidden
      select-none`,
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    itemIndicator: 'absolute right-2 text-(--select-text)',
    itemText: 'truncate',
    root: 'relative inline-flex',
    trigger: [
      'group inline-flex min-w-32 items-center justify-between',
      'state-layer-surface',
      // Reka's SelectTrigger sets data-invalid inside an invalid Field
      'data-invalid:[--select-accent:var(--color-danger-strong)]',
      'data-invalid:[--select-text:var(--color-danger-text)]',
      'cursor-pointer font-mono data-placeholder:text-muted',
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
      danger: [
        '[--select-accent:var(--color-danger-strong)]',
        '[--select-text:var(--color-danger-text)]',
      ],
      info: [
        '[--select-accent:var(--color-info-strong)]',
        '[--select-text:var(--color-info-text)]',
      ],
      neutral: [
        '[--select-accent:var(--color-neutral-strong)]',
        '[--select-text:var(--color-neutral-strong)]',
      ],
      primary: [
        '[--select-accent:var(--color-primary-strong)]',
        '[--select-text:var(--color-primary-text)]',
      ],
      secondary: [
        '[--select-accent:var(--color-secondary-strong)]',
        '[--select-text:var(--color-secondary-text)]',
      ],
      success: [
        '[--select-accent:var(--color-success-strong)]',
        '[--select-text:var(--color-success-text)]',
      ],
      warning: [
        '[--select-accent:var(--color-warning-strong)]',
        '[--select-text:var(--color-warning-text)]',
      ],
    },
    size: {
      lg: {
        base: 'body-lg',
        trigger: 'gap-3 py-2.5 ps-4 pe-2.5',
      },
      md: {
        base: 'body-md',
        trigger: 'gap-2 py-2 ps-3.5 pe-2',
      },
      sm: {
        base: 'body-sm',
        trigger: 'gap-1 py-1.5 ps-3 pe-1.5',
      },
    },
    variant: {
      filled: { trigger: 'bg-surface-raised' },
      ghost: { trigger: 'bg-transparent' },
      outline: {
        trigger: [
          'inset-ring-2 inset-ring-neutral-softest',
          'data-[state=open]:inset-ring-(--select-accent)',
        ],
      },
    },
  },
})

export type SelectVariantProps = VariantProps<typeof selectStyles>

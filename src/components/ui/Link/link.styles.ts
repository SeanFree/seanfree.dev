import { tv, type VariantProps } from 'tailwind-variants'

export const linkStyles = tv({
  base: 'font-mono font-bold text-contrast focus-ring',
  compoundVariants: [
    {
      class: [
        'inline-flex items-center justify-center whitespace-nowrap',
        'px-(--link-px) py-(--link-py)',
      ],
      variant: ['ghost', 'outline', 'marker', 'solid'],
    },
    {
      class: [
        '[--link-px:--spacing(3)] [--link-py:--spacing(1.5)]',
        'gap-1 body-sm',
      ],
      size: 'sm',
      variant: ['ghost', 'outline', 'marker', 'solid'],
    },
    {
      class: [
        '[--link-px:--spacing(3.5)] [--link-py:--spacing(2)]',
        'gap-2 body-md',
      ],
      size: 'md',
      variant: ['ghost', 'outline', 'marker', 'solid'],
    },
    {
      class: [
        '[--link-px:--spacing(4)] [--link-py:--spacing(2.5)]',
        'gap-3 body-lg',
      ],
      size: 'lg',
      variant: ['ghost', 'outline', 'marker', 'solid'],
    },
    {
      class: 'ps-(--link-py)',
      startIcon: true,
      variant: ['ghost', 'outline', 'marker', 'solid'],
    },
    {
      class: 'pe-(--link-py)',
      endIcon: true,
      variant: ['ghost', 'outline', 'marker', 'solid'],
    },
    {
      class: 'inline-flex items-center gap-1',
      endIcon: true,
      variant: 'inline',
    },
    {
      class: 'inline-flex items-center gap-1',
      startIcon: true,
      variant: 'inline',
    },
  ],
  defaultVariants: {
    color: 'secondary',
    rounded: false,
    size: 'md',
    variant: 'ghost',
  },
  variants: {
    color: {
      danger: [
        '[--link-strong:var(--color-danger-strong)]',
        '[--link-on:var(--color-on-danger)]',
        '[--link-text:var(--color-danger-text)]',
      ],
      info: [
        '[--link-strong:var(--color-info-strong)]',
        '[--link-on:var(--color-on-info)]',
        '[--link-text:var(--color-info-text)]',
      ],
      inverted: [
        '[--link-strong:var(--color-on-primary)]',
        '[--link-on:var(--color-primary-strong)]',
        '[--link-text:var(--color-on-primary)]',
      ],
      neutral: [
        '[--link-strong:var(--color-neutral-strongest)]',
        '[--link-on:var(--color-on-neutral)]',
        '[--link-text:var(--color-neutral-strongest)]',
      ],
      primary: [
        '[--link-strong:var(--color-primary-strong)]',
        '[--link-on:var(--color-on-primary)]',
        '[--link-text:var(--color-primary-text)]',
      ],
      secondary: [
        '[--link-strong:var(--color-secondary-strong)]',
        '[--link-on:var(--color-on-secondary)]',
        '[--link-text:var(--color-secondary-text)]',
      ],
      success: [
        '[--link-strong:var(--color-success-strong)]',
        '[--link-on:var(--color-on-success)]',
        '[--link-text:var(--color-success-text)]',
      ],
      warning: [
        '[--link-strong:var(--color-warning-strong)]',
        '[--link-on:var(--color-on-warning)]',
        '[--link-text:var(--color-warning-text)]',
      ],
    },
    endIcon: {
      true: '',
    },
    rounded: {
      true: 'rounded-full',
    },
    size: {
      lg: '',
      md: '',
      sm: '',
    },
    startIcon: {
      true: '',
    },
    variant: {
      ghost: [
        'state-layer-(color:--link-strong) hover:text-(--link-text)',
        `data-[active="true"]:bg-(--link-strong)
        data-[active="true"]:text-(--link-on)`,
        `aria-[current="page"]:bg-(--link-strong)
        aria-[current="page"]:text-(--link-on)`,
      ],
      inline: [
        'text-(--link-text) underline underline-offset-2',
        'hover:decoration-2',
      ],
      marker: [
        'bg-ground hover:bg-surface',
        'data-[active="true"]:bg-surface',
        'aria-[current="page"]:bg-surface',
        'border-l-2 border-l-(--link-strong)/45',
        'data-[active="true"]:border-l-(--link-strong)',
        'aria-[current="page"]:border-l-(--link-strong)',
      ],
      outline: [
        'text-(--link-text) inset-ring-2 inset-ring-(--link-strong)',
        'hover:bg-(--link-strong)/15',
      ],
      // matches Button's solid
      solid:
        'state-layer-(color:--link-on) bg-(--link-strong) text-(--link-on)',
    },
  },
})

export type LinkVariantProps = VariantProps<typeof linkStyles>

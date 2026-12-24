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
        'gap-1 text-xs md:text-sm',
      ],
      size: 'sm',
      variant: ['ghost', 'outline', 'marker', 'solid'],
    },
    {
      class: [
        '[--link-px:--spacing(3.5)] [--link-py:--spacing(2)]',
        'gap-2 text-sm md:text-base',
      ],
      size: 'md',
      variant: ['ghost', 'outline', 'marker', 'solid'],
    },
    {
      class: [
        '[--link-px:--spacing(4)] [--link-py:--spacing(2.5)]',
        'gap-3 text-base md:text-lg',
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
      danger: '[--link-strong:var(--color-danger-strong)]',
      info: '[--link-strong:var(--color-info-strong)]',
      inverted: '[--link-strong:var(--color-ground)]',
      neutral: '[--link-strong:var(--color-neutral-strongest)]',
      primary: '[--link-strong:var(--color-primary-strong)]',
      secondary: '[--link-strong:var(--color-secondary-strong)]',
      success: '[--link-strong:var(--color-success-strong)]',
      warning: '[--link-strong:var(--color-warning-strong)]',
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
        'state-layer-(color:--link-strong) hover:text-(--link-strong)',
        `data-[active="true"]:bg-(--link-strong)
        data-[active="true"]:text-ground`,
        `aria-[current="page"]:bg-(--link-strong)
        aria-[current="page"]:text-ground`,
      ],
      inline: [
        'text-(--link-strong) underline underline-offset-2',
        'hover:decoration-2',
      ],
      marker: [
        'bg-neutral-softest hover:bg-neutral-softer',
        'data-[active="true"]:bg-neutral-softer',
        'aria-[current="page"]:bg-neutral-softer',
        'border-l-2 border-l-(--link-strong)/45',
        'data-[active="true"]:border-l-(--link-strong)',
        'aria-[current="page"]:border-l-(--link-strong)',
      ],
      outline: [
        'text-(--link-strong) inset-ring-2 inset-ring-(--link-strong)',
        'hover:bg-(--link-strong)/25',
      ],
      // matches Button's solid
      solid: 'state-layer-ground bg-(--link-strong) text-ground',
    },
  },
})

export type LinkVariantProps = VariantProps<typeof linkStyles>

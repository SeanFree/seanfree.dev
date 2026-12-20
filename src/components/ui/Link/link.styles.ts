import { tv, type VariantProps } from 'tailwind-variants'

export const linkStyles = tv({
  base: 'font-mono font-bold text-contrast focus-ring',
  variants: {
    variant: {
      ghost: [
        'state-layer-(color:--link-strong) hover:text-(--link-strong)',
        `data-[active="true"]:bg-(--link-strong)
        data-[active="true"]:text-ground`,
        `aria-[current="page"]:bg-(--link-strong)
        aria-[current="page"]:text-ground`,
      ],
      outline: [
        'text-(--link-strong) inset-ring-2 inset-ring-(--link-strong)',
        'hover:bg-(--link-strong)/25',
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
    },
    color: {
      primary: '[--link-strong:var(--color-primary-strong)]',
      secondary: '[--link-strong:var(--color-secondary-strong)]',
      neutral: '[--link-strong:var(--color-neutral-strongest)]',
      danger: '[--link-strong:var(--color-danger-strong)]',
      success: '[--link-strong:var(--color-success-strong)]',
      warning: '[--link-strong:var(--color-warning-strong)]',
      info: '[--link-strong:var(--color-info-strong)]',
      inverted: '[--link-strong:var(--color-ground)]',
    },
    size: {
      sm: '',
      md: '',
      lg: '',
    },
    rounded: {
      true: 'rounded-full',
    },
  },
  compoundVariants: [
    {
      variant: ['ghost', 'outline', 'marker'],
      class: 'inline-flex items-center justify-center whitespace-nowrap',
    },
    {
      variant: ['ghost', 'outline', 'marker'],
      size: 'sm',
      class: 'gap-1 px-3 py-1.5 text-xs md:text-sm',
    },
    {
      variant: ['ghost', 'outline', 'marker'],
      size: 'md',
      class: 'gap-2 px-3.5 py-2 text-sm md:text-base',
    },
    {
      variant: ['ghost', 'outline', 'marker'],
      size: 'lg',
      class: 'gap-3 px-4 py-2.5 text-base md:text-lg',
    },
  ],
  defaultVariants: {
    variant: 'ghost',
    color: 'secondary',
    rounded: false,
    size: 'md',
  },
})

export type LinkVariantProps = VariantProps<typeof linkStyles>

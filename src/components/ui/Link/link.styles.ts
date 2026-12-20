import { tv, type VariantProps } from 'tailwind-variants'

export const linkStyles = tv({
  base: [
    'inline-flex items-center justify-center gap-2 font-bold',
    'font-mono whitespace-nowrap text-contrast',
    'focus-ring hover:text-(--link-strong)',
  ],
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
        'inset-ring-2 inset-ring-(--link-strong)',
        'px-4 py-3 text-(--link-strong)!',
        'hover:bg-(--link-strong)/25',
      ],
      inline: 'p-0 hover:text-(--link-strong) hover:underline',
      marker: [
        'bg-neutral-softest px-4 py-3 hover:text-contrast',
        'hover:bg-neutral-softer data-[active="true"]:bg-neutral-softer',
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
      'neutral-inverted': '[--link-strong:var(--color-ground)]',
    },
    size: {
      sm: 'gap-1 px-3 py-1.5 text-xs lg:text-sm',
      md: 'gap-2 px-3.5 py-2 text-sm lg:text-base',
      lg: 'gap-3 px-4 py-2.5 text-base lg:text-lg',
    },
    rounded: {
      true: 'rounded-full',
    },
  },
  defaultVariants: {
    variant: 'ghost',
    color: 'secondary',
    rounded: false,
    size: 'md',
  },
})

export type LinkVariantProps = VariantProps<typeof linkStyles>

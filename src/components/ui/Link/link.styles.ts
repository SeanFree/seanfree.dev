import { tv, type VariantProps } from 'tailwind-variants'

export const linkStyles = tv({
  base: [
    'inline-flex items-center gap-2',
    'font-mono whitespace-nowrap text-contrast',
    'focus-ring hover:text-(--link-fg)',
  ],
  variants: {
    variant: {
      ghost: [
        'px-4 py-3',
        'data-[active="true"]:bg-(--link-fg) data-[active="true"]:text-ground',
        'aria-[current="page"]:bg-(--link-fg) aria-[current="page"]:text-ground',
      ],
      outline: [
        'border-2 border-(--link-fg)',
        'px-4 py-3 text-(--link-fg)!',
        'hover:bg-(--link-fg)/25',
      ],
      inline: 'p-0 hover:text-(--link-fg) hover:underline',
      marker: [
        'bg-neutral-softest px-4 py-3 hover:text-contrast',
        'hover:bg-neutral-softer data-[active="true"]:bg-neutral-softer',
        'aria-[current="page"]:bg-neutral-softer',
        'border-l-2 border-l-(--link-fg)/45',
        'data-[active="true"]:border-l-(--link-fg)',
        'aria-[current="page"]:border-l-(--link-fg)',
      ],
    },
    color: {
      primary: '[--link-fg:var(--color-primary-strong)]',
      secondary: '[--link-fg:var(--color-secondary-strong)]',
      neutral: '[--link-fg:var(--color-neutral-strongest)]',
      'neutral-inverted': '[--link-fg:var(--color-ground)]',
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
})

export type LinkVariantProps = VariantProps<typeof linkStyles>

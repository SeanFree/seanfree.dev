import { tv, type VariantProps } from 'tailwind-variants'

export const buttonStyles = tv({
  base: [
    'flex items-center justify-center',
    'bg-transparent font-mono font-bold text-neutral-stronger',
    'uppercase focus-ring',
  ],
  variants: {
    variant: {
      solid: 'bg-(--button-accent) text-ground active:bg-(--button-accent)/80',
      outline: [
        'text-(--button-accent) inset-ring-2 inset-ring-(--button-accent)',
        'hover:bg-(--button-accent)/25 active:bg-(--button-accent)/40',
      ],
      ghost: [
        'hover:text-(--button-accent) active:bg-(--button-accent)/25',
        `data-[active="true"]:bg-(--button-accent)
        data-[active="true"]:text-ground`,
      ],
    },
    color: {
      primary: '[--button-accent:var(--color-primary-strong)]',
      secondary: '[--button-accent:var(--color-secondary-strong)]',
      neutral: '[--button-accent:var(--color-neutral-strongest)]',
      danger: '[--button-accent:var(--color-danger-strong)]',
      success: '[--button-accent:var(--color-success-strong)]',
      warning: '[--button-accent:var(--color-warning-strong)]',
      info: '[--button-accent:var(--color-info-strong)]',
      inverted: '[--button-accent:var(--color-ground)]',
    },
    size: {
      sm: 'text-xs: gap-1 px-3 py-1.5 md:text-sm',
      md: 'gap-2 px-3.5 py-2 text-sm md:text-base',
      lg: 'gap-3 px-4 py-2.5 text-base md:text-lg',
    },
    rounded: {
      true: 'rounded-full',
    },
    iconOnly: {
      true: '',
    },
  },
  compoundVariants: [
    { size: 'sm', iconOnly: true, class: 'p-1.5' },
    { size: 'md', iconOnly: true, class: 'p-2' },
    { size: 'lg', iconOnly: true, class: 'p-2.5' },
  ],
  defaultVariants: {
    variant: 'solid',
    color: 'primary',
    size: 'md',
    rounded: false,
  },
})

export type ButtonVariantProps = VariantProps<typeof buttonStyles>

import { tv, type VariantProps } from 'tailwind-variants'

export const buttonStyles = tv({
  base: [
    'inline-flex items-center justify-center',
    'px-(--button-px) py-(--button-py)',
    'bg-transparent font-mono font-bold text-neutral-stronger uppercase',
    'cursor-pointer focus-ring',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  variants: {
    variant: {
      solid: 'state-layer-ground bg-(--button-accent) text-ground',
      outline: [
        'text-(--button-accent) inset-ring-2 inset-ring-(--button-accent)',
        'state-layer-(color:--button-accent)',
      ],
      ghost: [
        'state-layer-(color:--button-accent) hover:text-(--button-accent)',
        `data-[active="true"]:bg-(--button-accent)
        data-[active="true"]:text-ground`,
      ],
      link: [
        'text-(--button-accent) underline-offset-2',
        'hover:underline active:no-underline',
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
      sm: [
        '[--button-px:--spacing(3)] [--button-py:--spacing(1.5)]',
        'gap-1 text-xs md:text-sm',
      ],
      md: [
        '[--button-px:--spacing(3.5)] [--button-py:--spacing(2)]',
        'gap-2 text-sm md:text-base',
      ],
      lg: [
        '[--button-px:--spacing(4)] [--button-py:--spacing(2.5)]',
        'gap-3 text-base md:text-lg',
      ],
    },
    rounded: {
      true: 'rounded-full',
    },
    startIcon: {
      true: 'ps-(--button-py)',
    },
    endIcon: {
      true: 'pe-(--button-py)',
    },
  },
  defaultVariants: {
    variant: 'solid',
    color: 'primary',
    size: 'md',
    rounded: false,
  },
})

export type ButtonVariantProps = VariantProps<typeof buttonStyles>

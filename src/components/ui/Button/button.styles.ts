import { tv, type VariantProps } from 'tailwind-variants'

export const buttonStyles = tv({
  base: [
    'inline-flex items-center justify-center',
    'px-(--button-px) py-(--button-py)',
    'bg-transparent font-mono font-bold text-default uppercase',
    'cursor-pointer focus-ring',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  defaultVariants: {
    color: 'primary',
    rounded: false,
    size: 'md',
    variant: 'solid',
  },
  variants: {
    color: {
      danger: [
        '[--button-accent:var(--color-danger-strong)]',
        '[--button-on:var(--color-on-danger)]',
        '[--button-text:var(--color-danger-text)]',
      ],
      info: [
        '[--button-accent:var(--color-info-strong)]',
        '[--button-on:var(--color-on-info)]',
        '[--button-text:var(--color-info-text)]',
      ],
      inverted: [
        '[--button-accent:var(--color-on-primary)]',
        '[--button-on:var(--color-primary-strong)]',
        '[--button-text:var(--color-on-primary)]',
      ],
      neutral: [
        '[--button-accent:var(--color-neutral-strongest)]',
        '[--button-on:var(--color-on-neutral)]',
        '[--button-text:var(--color-neutral-strongest)]',
      ],
      primary: [
        '[--button-accent:var(--color-primary-strong)]',
        '[--button-on:var(--color-on-primary)]',
        '[--button-text:var(--color-primary-text)]',
      ],
      secondary: [
        '[--button-accent:var(--color-secondary-strong)]',
        '[--button-on:var(--color-on-secondary)]',
        '[--button-text:var(--color-secondary-text)]',
      ],
      success: [
        '[--button-accent:var(--color-success-strong)]',
        '[--button-on:var(--color-on-success)]',
        '[--button-text:var(--color-success-text)]',
      ],
      warning: [
        '[--button-accent:var(--color-warning-strong)]',
        '[--button-on:var(--color-on-warning)]',
        '[--button-text:var(--color-warning-text)]',
      ],
    },
    endIcon: {
      true: 'pe-(--button-py)',
    },
    rounded: {
      true: 'rounded-full',
    },
    size: {
      lg: [
        '[--button-px:--spacing(4)] [--button-py:--spacing(2.5)]',
        'gap-3 body-lg',
      ],
      md: [
        '[--button-px:--spacing(3.5)] [--button-py:--spacing(2)]',
        'gap-2 body-md',
      ],
      sm: [
        '[--button-px:--spacing(3)] [--button-py:--spacing(1.5)]',
        'gap-1 body-sm',
      ],
    },
    startIcon: {
      true: 'ps-(--button-py)',
    },
    variant: {
      ghost: [
        'state-layer-(color:--button-accent) hover:text-(--button-text)',
        `data-[active="true"]:bg-(--button-accent)
        data-[active="true"]:text-(--button-on)`,
      ],
      link: [
        'text-(--button-text) underline-offset-2',
        'hover:underline active:no-underline',
      ],
      outline: [
        'text-(--button-text) inset-ring-2 inset-ring-(--button-accent)',
        'state-layer-(color:--button-accent)',
      ],
      solid: `state-layer-(color:--button-on) bg-(--button-accent)
      text-(--button-on)`,
    },
  },
})

export type ButtonVariantProps = VariantProps<typeof buttonStyles>

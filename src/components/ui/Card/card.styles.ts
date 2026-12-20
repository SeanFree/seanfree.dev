import { tv, type VariantProps } from 'tailwind-variants'

export const cardStyles = tv({
  slots: {
    base: '',
    header: 'p-2',
    body: 'p-2',
    footer: 'p-2',
  },
  variants: {
    variant: {
      solid: {
        base: `bg-(--card-ground) text-neutral-stronger
        [--card-accent:var(--card-soft)]`,
      },
      outline: {
        base: [
          'border-2 border-(--card-accent) bg-neutral-softer',
          '[--card-accent:var(--card-strong)]',
        ],
      },
      marker: {
        base: [
          'border-l-4 border-(--card-accent) bg-neutral-softer',
          '[--card-accent:var(--card-strong)]',
        ],
      },
      ghost: {
        base: ['bg-transparent'],
      },
    },
    color: {
      primary: [
        '[--card-ground:var(--color-primary-softer)]',
        '[--card-soft:var(--color-primary-soft)]',
        '[--card-strong:var(--color-primary-strong)]',
      ],
      secondary: [
        '[--card-ground:var(--color-secondary-softest)]',
        '[--card-soft:var(--color-secondary-soft)]',
        '[--card-strong:var(--color-secondary-strong)]',
      ],
      neutral: [
        '[--card-ground:var(--color-neutral-softer)]',
        '[--card-soft:var(--color-neutral-soft)]',
        '[--card-strong:var(--color-neutral)]',
      ],
      danger: [
        '[--card-ground:var(--color-danger-softest)]',
        '[--card-soft:var(--color-danger-soft)]',
        '[--card-strong:var(--color-danger-strong)]',
      ],
      warning: [
        '[--card-ground:var(--color-warning-softest)]',
        '[--card-soft:var(--color-warning-soft)]',
        '[--card-strong:var(--color-warning-strong)]',
      ],
      success: [
        '[--card-ground:var(--color-success-softest)]',
        '[--card-soft:var(--color-success-soft)]',
        '[--card-strong:var(--color-success-strong)]',
      ],
      info: [
        '[--card-ground:var(--color-info-softest)]',
        '[--card-soft:var(--color-info-soft)]',
        '[--card-strong:var(--color-info-strong)]',
      ],
    },
    compact: {
      true: {
        header: 'p-2',
        body: 'p-2',
        footer: 'p-2',
      },
      false: {
        header: 'p-2 md:p-4',
        body: 'p-2 md:p-4',
        footer: 'p-2 md:p-4',
      },
    },
    withHeaderDivider: {
      true: { header: 'border-b-2 border-(--card-accent)' },
    },
    withFooterDivider: {
      true: { footer: 'border-t-2 border-(--card-accent)' },
    },
  },
  defaultVariants: {
    variant: 'solid',
    color: 'neutral',
    compact: false,
    withHeaderDivider: true,
    withFooterDivider: true,
  },
})

export type CardVariantProps = VariantProps<typeof cardStyles>

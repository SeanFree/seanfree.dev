import { tv, type VariantProps } from 'tailwind-variants'

export const cardStyles = tv({
  defaultVariants: {
    color: 'neutral',
    compact: false,
    variant: 'solid',
    withFooterDivider: true,
    withHeaderDivider: true,
  },
  slots: {
    base: 'flex flex-col',
    body: 'flex-1 p-2',
    footer: 'p-2',
    header: 'p-2',
  },
  variants: {
    color: {
      danger: [
        '[--card-ground:var(--color-danger-softest)]',
        '[--card-soft:var(--color-danger-soft)]',
        '[--card-strong:var(--color-danger-strong)]',
      ],
      info: [
        '[--card-ground:var(--color-info-softest)]',
        '[--card-soft:var(--color-info-soft)]',
        '[--card-strong:var(--color-info-strong)]',
      ],
      neutral: [
        '[--card-ground:var(--color-surface)]',
        '[--card-soft:var(--color-neutral-softest)]',
        '[--card-strong:var(--color-neutral-softer)]',
      ],
      primary: [
        '[--card-ground:var(--color-primary-softest)]',
        '[--card-soft:var(--color-primary-soft)]',
        '[--card-strong:var(--color-primary-strong)]',
      ],
      secondary: [
        '[--card-ground:var(--color-secondary-softest)]',
        '[--card-soft:var(--color-secondary-soft)]',
        '[--card-strong:var(--color-secondary-strong)]',
      ],
      success: [
        '[--card-ground:var(--color-success-softest)]',
        '[--card-soft:var(--color-success-soft)]',
        '[--card-strong:var(--color-success-strong)]',
      ],
      warning: [
        '[--card-ground:var(--color-warning-softest)]',
        '[--card-soft:var(--color-warning-soft)]',
        '[--card-strong:var(--color-warning-strong)]',
      ],
    },
    compact: {
      false: {
        body: 'p-2 md:p-4',
        footer: 'p-2 md:p-4',
        header: 'p-2 md:p-4',
      },
      true: {
        body: 'p-2',
        footer: 'p-2',
        header: 'p-2',
      },
    },
    variant: {
      ghost: {
        base: 'bg-transparent [--card-accent:var(--border-color-muted)]',
      },
      marker: {
        base: [
          'border-l-4 border-(--card-accent) bg-surface',
          '[--card-accent:var(--card-strong)]',
        ],
      },
      outline: {
        base: [
          'border-2 border-(--card-accent)',
          '[--card-accent:var(--card-strong)]',
        ],
      },
      solid: {
        base: 'bg-(--card-ground) [--card-accent:var(--card-soft)]',
      },
    },
    withFooterDivider: {
      false: { footer: 'pt-0!' },
      true: { footer: 'border-t-2 border-(--card-accent)' },
    },
    withHeaderDivider: {
      false: { header: 'pb-0!' },
      true: { header: 'border-b-2 border-(--card-accent)' },
    },
  },
})

export type CardVariantProps = VariantProps<typeof cardStyles>

import { tv, type VariantProps } from 'tailwind-variants'
import { computed, toValue, type MaybeRefOrGetter } from 'vue'

export const linkStyles = tv({
  base: 'inline-flex items-center gap-2 whitespace-nowrap font-mono text-contrast hover:text-(--link-fg) focus-ring',
  variants: {
    variant: {
      ghost:
        'px-4 py-3 data-[active="true"]:bg-(--link-fg) data-[active="true"]:text-inverted',
      outline:
        'px-4 py-3 border-2 border-(--link-fg) text-(--link-fg)! hover:bg-(--link-fg)/25',
      inline: 'p-0 hover:text-(--link-fg) hover:underline',
      marker: [
        'px-4 py-3 bg-neutral-softest hover:text-contrast',
        'data-[active="true"]:bg-neutral-softer hover:bg-neutral-softer',
        'border-l-2 border-l-(--link-fg)/45 data-[active="true"]:border-l-(--link-fg)',
      ],
    },
    color: {
      primary: '[--link-fg:var(--theme-color-primary-strong)]',
      secondary: '[--link-fg:var(--theme-color-secondary-strong)]',
      neutral: '[--link-fg:var(--theme-color-neutral-strongest)]',
      'neutral-inverted': '[--link-fg:var(--theme-color-inverted)]',
    },
  },
})

export type LinkVariantProps = VariantProps<typeof linkStyles>

export const useLinkStyles = (props: MaybeRefOrGetter<LinkVariantProps>) =>
  computed(() => linkStyles(toValue(props)))

import { tv, type VariantProps } from 'tailwind-variants'
import { computed } from 'vue'

export const linkStyles = tv({
  base: 'inline-flex items-center gap-2 whitespace-nowrap font-mono text-white hover:text-(--link-fg)',
  variants: {
    variant: {
      ghost:
        'px-4 py-3 data-[active="true"]:bg-(--link-fg) data-[active="true"]:text-inverted',
      outline:
        'px-4 py-3 border-2 border-(--link-fg) text-(--link-fg) hover:bg-(--link-fg)/25',
      inline: 'p-0 hover:text-(--link-fg) hover:underline',
    },
    color: {
      primary: '[--link-fg:var(--theme-color-primary-stronger)]',
      secondary: '[--link-fg:var(--theme-color-secondary-stronger)]',
      neutral: '[--link-fg:var(--theme-color-neutral-strongest)]',
      'neutral-inverted': '[--link-fg:var(--theme-color-inverted)]',
    },
  },
})

export type LinkVariantProps = VariantProps<typeof linkStyles>

export const useLinkStyles = (props: LinkVariantProps) =>
  computed(() => linkStyles(props))

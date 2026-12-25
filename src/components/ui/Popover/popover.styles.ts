import { tv, type VariantProps } from 'tailwind-variants'

export const popoverStyles = tv({
  defaultVariants: {
    padded: true,
  },
  slots: {
    arrow: 'h-2 w-4 fill-neutral-softest stroke-neutral-softest',
    close: 'absolute top-2 right-2',
    content: [
      'relative z-popover text-base',
      'border-2 border-subtle bg-surface',
      'data-[side=top]:[--slide-y:0.25rem]',
      'data-[side=right]:[--slide-x:-0.25rem]',
      'data-[side=bottom]:[--slide-y:-0.25rem]',
      'data-[side=left]:[--slide-x:0.25rem]',
      'motion-safe:animate-fade-slide-in-fast',
      'motion-safe:data-[state=closed]:animate-fade-slide-out-fast',
    ],
  },
  variants: {
    padded: {
      true: { content: 'p-2 md:p-4' },
    },
  },
})

export type PopoverVariantProps = VariantProps<typeof popoverStyles>

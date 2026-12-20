import { tv, type VariantProps } from 'tailwind-variants'

export const popoverStyles = tv({
  slots: {
    content: [
      'relative z-50',
      'text-base text-neutral-strongest',
      'border-2 border-neutral-soft bg-neutral-softer',
      'data-[side=top]:[--slide-y:0.25rem]',
      'data-[side=right]:[--slide-x:-0.25rem]',
      'data-[side=bottom]:[--slide-y:-0.25rem]',
      'data-[side=left]:[--slide-x:0.25rem]',
      'motion-safe:animate-fade-slide-in-50',
      'motion-safe:data-[state=closed]:animate-fade-slide-out-50',
    ],
    close: 'absolute top-2 right-2',
    arrow: 'h-2 w-4 fill-neutral-soft stroke-neutral-soft',
  },
  variants: {
    padded: {
      true: { content: 'p-2 md:p-4' },
    },
  },
  defaultVariants: {
    padded: true,
  },
})

export type PopoverVariantProps = VariantProps<typeof popoverStyles>

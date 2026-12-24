import { tv } from 'tailwind-variants'

export const tooltipStyles = tv({
  slots: {
    arrow: 'h-2 w-4 fill-neutral-soft stroke-neutral-soft',
    content: [
      'relative z-50 max-w-64 px-3 py-1.5',
      'border-2 border-neutral-soft bg-neutral-softer',
      'font-mono text-sm text-neutral-strongest select-none',
      'data-[side=top]:[--slide-y:0.25rem]',
      'data-[side=right]:[--slide-x:-0.25rem]',
      'data-[side=bottom]:[--slide-y:-0.25rem]',
      'data-[side=left]:[--slide-x:0.25rem]',
      'motion-safe:animate-fade-slide-in-50',
      'motion-safe:data-[state=closed]:animate-fade-slide-out-50',
    ],
  },
})

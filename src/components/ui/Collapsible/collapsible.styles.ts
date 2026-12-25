import { tv } from 'tailwind-variants'

export const collapsibleStyles = tv({
  slots: {
    content: [
      'motion-safe:animate-collapsible-open-base',
      'motion-safe:data-[state=closed]:animate-collapsible-close-base',
    ],
    icon: [
      'text-primary-text transition-transform motion-reduce:transition-none',
      'group-data-[state=open]:rotate-180',
    ],
    trigger: [
      'group flex w-full items-center justify-between gap-2 p-2',
      'text-left font-mono font-semibold text-accented',
      'state-layer-surface-raised cursor-pointer focus-visible:focus-ring',
      'border-b-2 border-b-neutral-softest hover:bg-surface',
    ],
  },
})

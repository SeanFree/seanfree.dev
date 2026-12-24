import { tv } from 'tailwind-variants'

export const collapsibleStyles = tv({
  slots: {
    content: [
      'motion-safe:animate-collapsible-open',
      'motion-safe:data-[state=closed]:animate-collapsible-close',
    ],
    icon: [
      'text-primary-strong transition-transform motion-reduce:transition-none',
      'group-data-[state=open]:rotate-180',
    ],
    trigger: [
      'group flex w-full items-center justify-between gap-2 p-2',
      'text-left font-mono font-semibold text-neutral-strongest',
      'state-layer-neutral-soft cursor-pointer focus-visible:focus-ring',
      'border-b-2 border-b-neutral-soft hover:bg-neutral-softer',
    ],
  },
})

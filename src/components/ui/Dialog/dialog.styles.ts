import { tv } from 'tailwind-variants'

export const dialogStyles = tv({
  slots: {
    body: 'flex min-h-0 flex-col gap-2 overflow-y-auto p-2 md:gap-4 md:p-4',
    content: [
      'fixed inset-0 z-overlay m-auto flex size-fit flex-col',
      'max-h-[calc(100dvh-2rem)]',
      'max-w-[min(48rem,calc(100%-2rem))] min-w-[min(24rem,calc(100%-2rem))]',
      'border-2 border-subtle bg-surface',
      'text-base shadow-lg outline-hidden',
      'motion-safe:animate-fade-scale-in-base',
      'motion-safe:data-[state=closed]:animate-fade-scale-out-base',
    ],
    description: 'text-default',
    footer: 'border-t-2 border-t-neutral-softest p-2 md:p-4',
    header: [
      'flex shrink-0 items-center justify-between gap-4 p-2 md:p-4',
      'border-b-2 border-b-neutral-softest',
    ],
    overlay: [
      'fixed inset-0 z-overlay bg-overlay scanlines',
      'motion-safe:animate-fade-in-base',
      'motion-safe:data-[state=closed]:animate-fade-out-base',
    ],
    title: 'min-w-0 heading-sm wrap-break-word text-contrast',
  },
})

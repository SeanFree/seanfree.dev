import { tv, type VariantProps } from 'tailwind-variants'

export const terminalStyles = tv({
  defaultVariants: {
    size: 'md',
    variant: 'filled',
  },
  slots: {
    body: 'flex min-h-0 flex-1 scroll-y flex-col',
    command: 'ms-[1ch] text-contrast',
    cursor: [
      'inline-block h-[1.2em] w-[1ch] bg-primary-strong align-text-bottom',
      'motion-safe:animate-pulse',
    ],
    form: 'flex flex-1',
    header: [
      'truncate border-b-2 border-b-neutral-softest',
      'font-bold text-contrast',
    ],
    input: [
      'min-w-40 flex-1 bg-transparent text-contrast outline-none',
      'caret-primary-strong [caret-shape:block] placeholder:text-muted',
    ],
    inputLine: [
      'flex min-w-0 flex-1 flex-wrap content-start gap-x-[1ch]',
      'cursor-text',
    ],
    output: 'whitespace-pre-wrap',
    root: [
      'flex min-w-0 flex-col font-mono wrap-anywhere text-default',
      '[font-variant-ligatures:none]',
      'has-[input:focus-visible]:outline-3',
      'has-[input:focus-visible]:outline-offset-2',
      'has-[input:focus-visible]:outline-focus',
    ],
  },
  variants: {
    error: {
      true: { output: 'text-danger' },
    },
    pending: {
      true: { inputLine: 'opacity-0' },
    },
    size: {
      lg: { body: 'px-4 py-2.5', header: 'px-4 py-2.5', root: 'body-lg' },
      md: { body: 'px-3.5 py-2', header: 'px-3.5 py-2', root: 'body-md' },
      sm: { body: 'px-3 py-1.5', header: 'px-3 py-1.5', root: 'body-sm' },
    },
    variant: {
      filled: { root: 'bg-surface' },
      outline: { root: 'border-2 border-neutral-softest bg-ground' },
    },
  },
})

// colors follow oh-my-zsh's default theme, robbyrussell
export const terminalPromptStyles = tv({
  defaultVariants: {
    failed: false,
  },
  slots: {
    arrow: 'me-[1ch] font-bold',
    branch: 'font-normal text-danger',
    directory: 'font-bold text-info',
    dirty: 'text-warning',
    prefix: 'inline-flex font-bold text-secondary',
    root: 'inline-flex gap-[1ch] whitespace-nowrap select-none',
  },
  variants: {
    failed: {
      false: { arrow: 'text-success' },
      true: { arrow: 'text-danger' },
    },
  },
})

export type TerminalVariantProps = VariantProps<typeof terminalStyles>

import { createGlobalThemeContract } from '@vanilla-extract/css'

export const spacingContract = createGlobalThemeContract({
  size: 'size',
  gutter: {
    none: 'gutter-none',
    xs: 'gutter-xs',
    sm: 'gutter-sm',
    md: 'gutter-md',
    lg: 'gutter-lg',
    xl: 'gutter-xl',
  },
})

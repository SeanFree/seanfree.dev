import { createGlobalThemeContract } from '@vanilla-extract/css'

export const spacingContract = createGlobalThemeContract({
  gutter: {
    xs: 'gutter-xs',
    sm: 'gutter-sm',
    md: 'gutter-md',
    lg: 'gutter-lg',
    xl: 'gutter-xl',
  },
})

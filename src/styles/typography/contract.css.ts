import { createGlobalThemeContract } from '@vanilla-extract/css'

export const typographyContract = createGlobalThemeContract({
  font: {
    display: 'font-display',
    sans: 'font-sans',
    mono: 'font-mono',
    wildcard: 'font-wildcard',
    size: {
      '2xs': 'font-size-2xs',
      xs: 'font-size-xs',
      sm: 'font-size-sm',
      md: 'font-size-md',
      lg: 'font-size-lg',
      xl: 'font-size-xl',
      '2xl': 'font-size-2xl',
      '3xl': 'font-size-3xl',
      '4xl': 'font-size-4xl',
      '5xl': 'font-size-5xl',
    },
  },
})

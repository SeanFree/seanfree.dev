import { createGlobalTheme } from '@vanilla-extract/css'
import { typographyContract } from './contract.css'
import { tokens } from '../layers.css'
import { toRem } from '../utils'

createGlobalTheme(':root', typographyContract, {
  '@layer': tokens,
  font: {
    display: "'BBH Bartle', serif",
    sans: "'Space Grotesk Variable', system-ui, sans-serif",
    mono: "'Victor Mono Variable', ui-monospace, monospace",
    wildcard: "'Libre Barcode 128 Text', monospace",
    size: {
      '2xs': toRem(10),
      xs: toRem(12),
      sm: toRem(14),
      md: toRem(16),
      lg: toRem(20),
      xl: toRem(24),
      '2xl': toRem(28),
      '3xl': toRem(32),
      '4xl': toRem(40),
      '5xl': toRem(48),
    },
  },
})

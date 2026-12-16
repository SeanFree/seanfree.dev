import { createGlobalTheme } from '@vanilla-extract/css'
import { spacingContract } from './contract.css'
import { tokens } from '../layers.css'
import { toRem } from '../utils'

createGlobalTheme(':root', spacingContract, {
  '@layer': tokens,
  size: '0.25rem', // base size used to calc() scale varss
  gutter: {
    none: '0',
    xs: toRem(2),
    sm: toRem(4),
    md: toRem(8),
    lg: toRem(12),
    xl: toRem(16),
  },
})

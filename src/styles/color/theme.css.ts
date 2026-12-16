import { createGlobalTheme } from '@vanilla-extract/css'
import { black, ramps, white } from './ramps'
import { status } from './status'
import { themes } from './themes'
import { tokens } from '../layers.css'
import {
  rampsContract,
  statusContract,
  swatchContract,
  themeContract,
} from './contract.css'
import { toCss } from './utils'

createGlobalTheme(':root', swatchContract, {
  '@layer': tokens,
  black: toCss(black),
  white: toCss(white),
})

// Base colors
for (const { name, steps } of ramps) {
  createGlobalTheme(':root', rampsContract[name], {
    '@layer': tokens,
    ...(Object.fromEntries(
      Object.entries(steps).map(([step, value]) => [step, toCss(value)]),
    ) as Record<keyof typeof steps, string>),
  })
}

// Status colors
createGlobalTheme("[data-theme]:not([data-theme$='dark'])", statusContract, {
  '@layer': tokens,
  ...status.light,
})
createGlobalTheme("[data-theme$='dark']", statusContract, {
  '@layer': tokens,
  ...status.dark,
})

// Theme colors
for (const [name, { light, dark }] of Object.entries(themes)) {
  createGlobalTheme(`[data-theme='${name}']`, themeContract, {
    '@layer': tokens,
    ...light,
  })
  createGlobalTheme(`[data-theme='${name}-dark']`, themeContract, {
    '@layer': tokens,
    ...dark,
  })
}

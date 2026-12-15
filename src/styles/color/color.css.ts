import { createGlobalTheme } from '@vanilla-extract/css'
import { black, ramps, white, type ColorValue } from './ramps'
import { status } from './status'
import { themes } from './themes'
import { tokens } from '../layers.css'
import {
  rampsContract,
  statusContract,
  swatchContract,
  themeContract,
} from './contract.css'

const CSS_FUNCTIONS = new Set(['oklch', 'oklab', 'lab', 'lch', 'hsl', 'hwb'])

const toCss = ({ colorSpace, components, alpha, hex }: ColorValue) => {
  if (hex && colorSpace === 'srgb' && alpha === undefined) return hex

  const values = components.map((v) => v ?? 'none').join(' ')
  const withAlpha = alpha === undefined ? values : `${values} / ${alpha}`

  return CSS_FUNCTIONS.has(colorSpace)
    ? `${colorSpace}(${withAlpha})`
    : `color(${colorSpace} ${withAlpha})`
}

createGlobalTheme(':root', swatchContract, {
  '@layer': tokens,
  black: toCss(black),
  white: toCss(white),
})

for (const { name, steps } of ramps) {
  createGlobalTheme(':root', rampsContract[name], {
    '@layer': tokens,
    ...(Object.fromEntries(
      Object.entries(steps).map(([step, value]) => [step, toCss(value)]),
    ) as Record<keyof typeof steps, string>),
  })
}

createGlobalTheme("[data-theme]:not([data-theme$='dark'])", statusContract, {
  '@layer': tokens,
  ...status.light,
})
createGlobalTheme("[data-theme$='dark']", statusContract, {
  '@layer': tokens,
  ...status.dark,
})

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

import { style, type StyleRule } from '@vanilla-extract/css'
import { base, components, utilities } from './layers.css'
import {
  rampsContract,
  statusContract,
  themeContract,
} from './color/contract.css'

export const palette = Object.fromEntries(
  Object.entries({
    ...rampsContract,
    ...themeContract,
    ...statusContract,
  }).flatMap(([role, shades]) =>
    typeof shades === 'string'
      ? [[role, shades]]
      : Object.entries(shades).map(([shade, v]) => [
          shade === 'DEFAULT' ? role : `${role}-${shade}`,
          v,
        ]),
  ),
)

export const toRem = (px: number, root: number = 16) => `${px / root}rem`

export const inLayer = (name: string, rule: StyleRule): StyleRule => ({
  '@layer': {
    [name]: rule,
  },
})

export const baseStyle = (rule: StyleRule) => style(inLayer(base, rule))

export const componentStyle = (rule: StyleRule) =>
  style(inLayer(components, rule))

export const utilityStyle = (rule: StyleRule) => style(inLayer(utilities, rule))

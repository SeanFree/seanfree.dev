import {
  globalStyle,
  style,
  type GlobalStyleRule,
  type StyleRule,
} from '@vanilla-extract/css'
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

export const transparentize = (color: string, percent: number) =>
  `color-mix(in oklch, ${color} ${percent}%, transparent)`

export const inLayer = (name: string, rule: StyleRule): StyleRule => ({
  '@layer': {
    [name]: rule,
  },
})

export const baseStyle = (rule: StyleRule, debugId?: string) =>
  style(inLayer(base, rule), debugId)

/**
 * @description Only for standalone component classes.
 *
 * For `recipe()` use `inLayer(components, ...)`
 */
export const componentStyle = (rule: StyleRule, debugId?: string) =>
  style(inLayer(components, rule), debugId)

export const utilityStyle = (rule: StyleRule, debugId?: string) =>
  style(inLayer(utilities, rule), debugId)

export const globalUtility = (selector: `.${string}`, rule: GlobalStyleRule) =>
  globalStyle(selector, { '@layer': { [utilities]: rule } })

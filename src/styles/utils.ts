import {
  globalStyle,
  style,
  type GlobalStyleRule,
  type StyleRule,
} from '@vanilla-extract/css'
import { base, components, utilities } from './layers.css'

/**
 * @param {number} px
 *  The target size in pixels
 * @param {number} root
 *  The root size in pixels (default `16`)
 *
 * @returns `${number}rem`
 */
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

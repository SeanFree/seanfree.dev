// oxlint-disable no-useless-escape
import animations from '@/styles/animations.css?raw'
import accent from '@/styles/color/accent.css?raw'
import border from '@/styles/color/border.css?raw'
import ramps from '@/styles/color/ramps.css?raw'
import text from '@/styles/color/text.css?raw'
import layers from '@/styles/layers.css?raw'
import patterns from '@/styles/patterns.css?raw'
import typography from '@/styles/typography.css?raw'
import utilities from '@/styles/utilities.css?raw'

export const rampLevels = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const

export type RampLevel = (typeof rampLevels)[number]

export const shadeLevels = [
  '-softest',
  '-softer',
  '-soft',
  '-',
  '-strong',
  '-stronger',
  '-strongest',
] as const

export const rampVars = [...ramps.matchAll(/(--[\w\d-]+)\s*:\s*([^;]+);/g)].map(
  ([, name, value]) => ({
    name,
    value: value!.trim(),
  }),
)

export const readThemeVars = (src: string) =>
  [...src.matchAll(/(--[\w-]+):\s(var\(--[\w\d-]+\));/g)].map(
    ([, name, value]) => ({
      name,
      value: value!.trim(),
    }),
  )

const tokenVars = readThemeVars([accent, border, text].join('\n'))

export const getTokenTarget = (token: string) =>
  tokenVars
    .find(({ name }) => name === token)
    ?.value.replace(/^var\(--color-(.+)\)$/, '$1')

const readTokenValue = (src: string, token: string) =>
  src.match(new RegExp(`${token}:\\s*([^;]+);`))?.[1]

export const getDuration = (name: string) =>
  readTokenValue(animations, `--transition-duration-${name}`)

export const getLayer = (name: string) =>
  readTokenValue(layers, `--z-index-${name}`)

export const getStateOpacity = (state: 'active' | 'hover') =>
  readTokenValue(utilities, `--state-layer-${state}-opacity`)

export const getPatternVars = (className: string) => {
  const [, block = ''] =
    patterns.match(new RegExp(`@utility ${className} \\{([^}]+)\\}`)) ?? []

  return [
    ...block.matchAll(/(--[\w-]+): (\d\w*);/g),
    ...block.matchAll(/var\((--[\w-]+), var\(--color-([\w-]+)\)\)/g),
  ].map(([, name, value]) => ({ name: name!, value: value! }))
}

const toPx = (size: string) => {
  const rem = size.startsWith('[')
    ? size.slice(1, -1)
    : getComputedStyle(document.documentElement).getPropertyValue(
        `--text-${size}`,
      )

  return `${parseFloat(rem) * 16}px`
}

/** Smallest and largest font size applied by a typography utility */
export const getFontSizes = (className: string) => {
  const applied = typography.match(
    new RegExp(`@utility ${className} \\{\\s*@apply ([^;]+);`),
  )![1]!
  const sizes = [...applied.matchAll(/text-(\[[^\]]+\]|\w+)/g)].map(
    ([, size]) => toPx(size!),
  )

  return { desktop: sizes.at(-1)!, mobile: sizes[0]! }
}

const pickStylesheet = (selector: string) => {
  let src = null

  sheets: for (const stylesheet of document.styleSheets) {
    if (stylesheet.href && new URL(stylesheet.href).origin !== location.origin)
      continue
    for (const rule of stylesheet.cssRules) {
      if ('selectorText' in rule && rule.selectorText === selector) {
        src = rule.cssText
        break sheets
      }
    }
  }

  return src
}

export const statusVars = {
  dark: readThemeVars(pickStylesheet(`[data-theme$=\"dark\"]`)!),
  light: readThemeVars(
    pickStylesheet(`[data-theme]:not([data-theme$=\"dark\"])`)!,
  ),
}

export const themeVars = {
  acid: {
    dark: readThemeVars(pickStylesheet(`[data-theme=\"acid-dark\"]`)!),
    light: readThemeVars(pickStylesheet(`[data-theme=\"acid\"]`)!),
  },
  thermite: {
    dark: readThemeVars(pickStylesheet(`[data-theme=\"thermite-dark\"]`)!),
    light: readThemeVars(pickStylesheet(`[data-theme=\"thermite\"]`)!),
  },
  voltage: {
    dark: readThemeVars(pickStylesheet(`[data-theme=\"voltage-dark\"]`)!),
    light: readThemeVars(pickStylesheet(`[data-theme=\"voltage\"]`)!),
  },
}

// oxlint-disable no-useless-escape
import ramps from '@/styles/color/ramps.css?raw'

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

const pickStylesheet = (selector: string) => {
  let src = null

  sheets: for (const stylesheet of document.styleSheets) {
    if (stylesheet.href) continue
    for (const rule of stylesheet.cssRules) {
      if (
        'selectorText' in rule &&
        // oxlint-disable-next-line no-useless-escape
        rule.selectorText === selector
      ) {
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

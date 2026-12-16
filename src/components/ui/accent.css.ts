import { createVar } from '@vanilla-extract/css'
import { statusContract, themeContract } from '@/styles/color/contract.css'
import { components } from '@/styles/layers.css'
import { inLayer, transparentize } from '@/styles/utils'

export const accent = createVar('accent')

export const withAccent = (color: string) =>
  inLayer(components, { vars: { [accent]: color } })

export const ghost = inLayer(components, {
  selectors: {
    '&:hover': {
      color: accent,
    },
    '&[data-active="true"]': {
      backgroundColor: accent,
      color: themeContract.ground,
    },
  },
})

export const outline = inLayer(components, {
  border: `2px solid ${accent}`,
  color: accent,
  selectors: {
    '&:hover': {
      backgroundColor: transparentize(accent, 25),
    },
  },
})

export const accentColors = {
  primary: withAccent(themeContract.primary.strong),
  secondary: withAccent(themeContract.secondary.strong),
  neutral: withAccent(themeContract.neutral.strongest),
  danger: withAccent(statusContract.danger.strong),
  success: withAccent(statusContract.success.strong),
  warning: withAccent(statusContract.warning.strong),
  info: withAccent(statusContract.info.strong),
  inverted: withAccent(themeContract.ground),
}

import { createSharedComposable } from '@vueuse/core'
import { shallowRef } from 'vue'

import type { UiColorRole } from '@/types'

import { readThemeColor } from '@/animation/color'

import { useTheme } from './useTheme'

const readScale = (name: UiColorRole) => ({
  base: readThemeColor(`--color-${name}`),
  soft: readThemeColor(`--color-${name}-soft`),
  softer: readThemeColor(`--color-${name}-softer`),
  softest: readThemeColor(`--color-${name}-softest`),
  strong: readThemeColor(`--color-${name}-strong`),
  stronger: readThemeColor(`--color-${name}-stronger`),
})

const readColors = () => ({
  ground: readThemeColor('--color-ground'),
  neutral: readScale('neutral'),
  primary: readScale('primary'),
  secondary: readScale('secondary'),
})

export const useThemeColors = createSharedComposable(() => {
  const { onThemeChange } = useTheme()
  const colors = shallowRef(readColors())

  onThemeChange(() => {
    colors.value = readColors()
  })

  return colors
})

import { shallowRef } from 'vue'

import { readThemeColor } from '@/animation/color'

import { useTheme } from './useTheme'

const readScale = (name: 'primary' | 'secondary') => ({
  base: readThemeColor(`--color-${name}`),
  soft: readThemeColor(`--color-${name}-soft`),
  strong: readThemeColor(`--color-${name}-strong`),
})

const readColors = () => ({
  primary: readScale('primary'),
  secondary: readScale('secondary'),
})

export const useThemeColors = () => {
  const { onThemeChange } = useTheme()
  const colors = shallowRef(readColors())

  onThemeChange(() => {
    colors.value = readColors()
  })

  return colors
}

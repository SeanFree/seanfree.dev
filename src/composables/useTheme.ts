import { createSharedComposable, useLocalStorage } from '@vueuse/core'
import { computed, watchEffect } from 'vue'

export type ThemeName = 'acid' | 'voltage' | 'thermite'
export type ThemeValue = ThemeName | `${ThemeName}-dark`

export const themes: ThemeName[] = ['acid', 'voltage', 'thermite'] as const

const THEME_KEY = 'seanfree.dev:theme' as const
const defaultTheme: ThemeValue = 'acid-dark'

const isThemeValue = (value: unknown): value is ThemeValue =>
  typeof value === 'string' &&
  themes.includes(value.replace('-dark', '') as ThemeName)

export const useTheme = createSharedComposable(() => {
  const stored = useLocalStorage<ThemeValue>(THEME_KEY, defaultTheme)

  const name = computed<ThemeName>(
    () => stored.value.replace('-dark', '') as ThemeName,
  )
  const theme = computed<ThemeValue>({
    get: () => (isThemeValue(stored.value) ? stored.value : defaultTheme),
    set: (value) => (stored.value = value),
  })
  const setTheme = (themeName: ThemeName, dark = true) => {
    theme.value = `${themeName}${dark ? '-dark' : ''}`
  }
  const isDark = computed(() => stored.value.endsWith('dark'))
  const toggleDark = () => setTheme(name.value, !isDark.value)

  watchEffect(() => {
    document.documentElement.dataset.theme = theme.value
  })

  return {
    name,
    theme,
    setTheme,
    isDark,
    toggleDark,
  }
})

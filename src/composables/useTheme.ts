import {
  createEventHook,
  createSharedComposable,
  useLocalStorage,
  usePreferredDark,
} from '@vueuse/core'
import { computed, watchEffect } from 'vue'

export type ThemeName = 'acid' | 'voltage' | 'thermite'
export type ThemeMode = 'light' | 'dark' | 'auto'
export type ThemeValue = ThemeName | `${ThemeName}-dark`

export const themes: ThemeName[] = ['acid', 'voltage', 'thermite'] as const
export const modes: ThemeMode[] = ['light', 'dark', 'auto'] as const

const THEME_KEY = 'seanfree.dev:theme' as const
const MODE_KEY = 'seanfree.dev:mode' as const
const defaultTheme: ThemeName = 'acid'
const defaultMode: ThemeMode = 'auto'

let faviconTemplate: string | undefined

const syncFavicon = async () => {
  const link = document.querySelector<HTMLLinkElement>('#favicon-link')
  if (!link) return

  const color = getComputedStyle(document.documentElement)
    .getPropertyValue('--color-primary-strong')
    .trim()

  if (!color) return

  faviconTemplate ??= await fetch('/favicon.svg').then((res) => res.text())
  const svg = faviconTemplate!.replace(
    '<style>',
    `<style>:root { --color-primary-strong: ${color}; }`,
  )
  link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const isThemeName = (value: unknown): value is ThemeName =>
  themes.includes(value as ThemeName)
const isThemeMode = (value: unknown): value is ThemeMode =>
  modes.includes(value as ThemeMode)

export const useTheme = createSharedComposable(() => {
  const storedName = useLocalStorage<ThemeName>(THEME_KEY, defaultTheme)
  const storedMode = useLocalStorage<ThemeMode>(MODE_KEY, defaultMode)
  const prefersDark = usePreferredDark()
  const themeChange = createEventHook<ThemeValue>()

  const name = computed<ThemeName>(() =>
    isThemeName(storedName.value) ? storedName.value : defaultTheme,
  )
  const mode = computed<ThemeMode>(() =>
    isThemeMode(storedMode.value) ? storedMode.value : defaultMode,
  )

  const isDark = computed(() =>
    mode.value === 'auto' ? prefersDark.value : mode.value === 'dark',
  )
  const theme = computed<ThemeValue>(
    () => `${name.value}${isDark.value ? '-dark' : ''}`,
  )

  const setTheme = (themeName: ThemeName) => (storedName.value = themeName)
  const setMode = (themeMode: ThemeMode) => (storedMode.value = themeMode)

  const toggleDark = () => setMode(isDark.value ? 'light' : 'dark')

  watchEffect(() => {
    document.documentElement.dataset.theme = theme.value
    themeChange.trigger(theme.value)
    syncFavicon()
  })

  return {
    isDark,
    mode,
    name,
    onThemeChange: themeChange.on,
    setMode,
    setTheme,
    theme,
    toggleDark,
  }
})

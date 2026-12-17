<script setup lang="ts">
import { computed, ref } from 'vue'
import type { UiColorRole } from '@/types'
import { useTheme, type ThemeName } from '@/composables/useTheme'
import { statusVars, themeVars } from '../docs/utils'
import Color from 'colorjs.io'

const { roleName } = defineProps<{
  roleName: UiColorRole
}>()

const statusRoles = ['danger', 'warning', 'success', 'info']

const isStatusRole = computed(() => statusRoles.includes(roleName))

const { name: themeName, isDark } = useTheme()

const selectedTheme = ref<ThemeName>(themeName.value)
const dark = ref(isDark.value)

type Swatch = {
  rampLevel: number
  rawVar: string
  shadeIndex: number
  oklch: string
}

const swatches = computed(() => {
  const vars = isStatusRole.value ? statusVars : themeVars[selectedTheme.value]
  const rootStyles = getComputedStyle(document.body)

  return vars[dark.value ? 'dark' : 'light'].reduce(
    (acc, { name, value }) => {
      if (name!.includes(roleName)) {
        const shadeLevel = name!.slice(name!.lastIndexOf('-') + 1)
        const rawVar = value.slice(4, -1)
        const oklch = rootStyles.getPropertyValue(rawVar)

        acc[shadeLevel === roleName ? 'base' : shadeLevel] = {
          rampLevel: Number(value.match(/\d+/g)![0]),
          rawVar,
          shadeIndex: Object.keys(acc).length - 3,
          oklch,
        }
      }

      return acc
    },
    {} as Record<string, Swatch>,
  )
})

const baseRampColor = computed(() =>
  swatches.value.base?.rawVar.replace('--color-', ''),
)

const bgClasses: Record<UiColorRole, string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  neutral: 'bg-neutral',
  danger: 'bg-danger',
  warning: 'bg-warning',
  success: 'bg-success',
  info: 'bg-info',
}

const getLightness = (color: string) => new Color(color).l
</script>

<template>
  <div class="flex flex-col items-stretch gap-1">
    <div class="flex flex-col gap-12 p-2" :class="bgClasses[roleName]">
      <h4
        class="font-display text-2xl uppercase"
        :class="
          getLightness(swatches.base!.oklch)! < 0.65
            ? 'text-white'
            : 'text-black'
        "
      >
        {{ roleName }}
      </h4>
      <div class="flex flex-col font-mono text-sm font-semibold text-black">
        <p>--color-{{ roleName }}</p>
        <p>{{ baseRampColor }}</p>
        <p>{{ swatches.base!.oklch }}</p>
      </div>
    </div>
    <ul class="grid grid-cols-7 gap-1 font-mono text-xs">
      <li
        v-for="{ rampLevel, shadeIndex, oklch } in swatches"
        :key="shadeIndex"
        class="flex flex-col gap-1 p-1"
        :class="getLightness(oklch)! < 0.65 ? 'text-white' : 'text-black'"
        :style="{
          backgroundColor: oklch,
        }"
      >
        <span>
          {{ shadeIndex }}
        </span>
        <span>
          {{ rampLevel }}
        </span>
      </li>
    </ul>
  </div>
</template>

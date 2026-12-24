<script setup lang="ts">
import Color from 'colorjs.io'
import { computed } from 'vue'

import type { UiColorRole } from '@/types'

import { useTheme } from '@/composables/useTheme'

import { statusVars, themeVars } from '../utils'

const { roleName } = defineProps<{
  roleName: UiColorRole
}>()

const statusRoles = ['danger', 'warning', 'success', 'info']

const isStatusRole = computed(() => statusRoles.includes(roleName))

const { isDark, name: themeName } = useTheme()

type Swatch = {
  oklch: string
  rampLevel: number
  rawVar: string
  shadeIndex: number
}

const swatches = computed(() => {
  const vars = isStatusRole.value ? statusVars : themeVars[themeName.value]
  const rootStyles = getComputedStyle(document.body)

  return vars[isDark.value ? 'dark' : 'light'].reduce(
    (acc, { name, value }) => {
      if (name!.includes(roleName)) {
        const shadeLevel = name!.slice(name!.lastIndexOf('-') + 1)
        const rawVar = value.slice(4, -1)
        const oklch = rootStyles.getPropertyValue(rawVar)

        acc[shadeLevel === roleName ? 'base' : shadeLevel] = {
          oklch,
          rampLevel: Number(value.match(/\d+/g)![0]),
          rawVar,
          shadeIndex: Object.keys(acc).length - 3,
        }
      }

      return acc
    },
    {} as Record<string, Swatch>,
  )
})

const getLightness = (color: string) => new Color(color).l

const baseRampColor = computed(() =>
  swatches.value.base?.rawVar.replace('--color-', ''),
)

const baseLightness = computed(() => getLightness(swatches.value.base!.oklch)!)
</script>

<template>
  <div class="flex flex-col items-stretch gap-1">
    <div
      class="flex flex-col gap-12 overflow-hidden p-2"
      :style="{
        backgroundColor: swatches.base!.oklch,
      }"
    >
      <h4
        class="font-display text-2xl uppercase"
        :class="baseLightness < 0.65 ? 'text-white' : 'text-black'"
      >
        {{ roleName }}
      </h4>
      <div
        class="flex flex-col font-mono text-sm font-semibold"
        :class="baseLightness < 0.65 ? 'text-white' : 'text-black'"
      >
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

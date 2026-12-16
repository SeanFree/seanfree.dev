<script setup lang="ts">
import { computed } from 'vue'
import Color from 'colorjs.io'
import tokens from '@/styles/generated/tokens.json'
import type { UiRampName } from '@/types'
import { textColor } from '@/styles/color/utilities.css'

const { name } = defineProps<{
  name: UiRampName
}>()

const ramp = computed(() => tokens.color[name])

const hueRange = computed(() => {
  const hues = Object.values(ramp.value).map(
    ({ $value }) => $value.components[2]!,
  ) as Array<number>

  return `${hues.at(0)}° - ${hues.at(-1)}°`
})

const peakContrast = computed(() =>
  Math.max(
    ...Object.values(ramp.value).map(({ $value }) => $value.components[1]!),
  ),
)

const isP3 = ([l, c, h]: number[]) => {
  const color = new Color('oklch', [l!, c!, h!])

  return !color.inGamut('srgb') && color.inGamut('p3')
}
</script>

<template>
  <tr class="font-mono text-sm border-b-2 border-b-neutral-soft">
    <td class="uppercase pr-4 py-3 min-w-36" :class="textColor.contrast">
      {{ name.replace('-', ' ') }}
    </td>
    <td class="uppercase px-4 py-3 min-w-40" :class="textColor.contrast">
      {{ hueRange }}
    </td>
    <td class="uppercase px-4 py-3 min-w-20" :class="textColor.contrast">
      {{ peakContrast }}
    </td>
    <td
      v-for="({ $value }, level) in ramp"
      :key="level"
      class="p-2 text-right"
      :class="$value.components[0]! < 0.65 ? 'text-white' : 'text-black'"
      :style="{
        backgroundColor: `oklch(${$value.components.join(' ')})`,
      }"
    >
      <span class="sr-only">{{ `--color-${name}-${level}` }}</span>
      <span v-if="isP3($value.components)" class="text-xs">P3</span>
    </td>
  </tr>
</template>

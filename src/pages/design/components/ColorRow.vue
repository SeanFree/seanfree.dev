<script setup lang="ts">
import { computed } from 'vue'
import Color from 'colorjs.io'
import { rampVars } from '../docs/utils'
import type { UiRampName } from '@/types'

const reOklch = /^oklch\(([\d\\.]+%)\s([\d\\.]+)\s([\d\\.]+)\)$/g

const toComponents = (value: string) =>
  [...value.matchAll(reOklch)][0]!.slice(1, 4)

const { rampName } = defineProps<{
  rampName: UiRampName
}>()

const vars = computed(
  () => rampVars.filter(({ name }) => name?.includes(rampName))!,
)

const hueRange = computed(() => {
  const hues = vars.value.map(({ value }) =>
    Number(toComponents(value)!.at(-1)),
  ) as Array<number>

  return `${hues.at(0)}° - ${hues.at(-1)}°`
})

const peakContrast = computed(() =>
  Math.max(...vars.value.map(({ value }) => Number(toComponents(value)[1]))),
)

const isP3 = (value: string) => {
  const color = new Color(value)

  return !color.inGamut('srgb') && color.inGamut('p3')
}
</script>

<template>
  <tr class="border-b-2 border-b-neutral-soft font-mono text-sm">
    <td class="min-w-36 py-3 pr-4 pl-2 text-contrast uppercase">
      {{ rampName.replace('-', ' ') }}
    </td>
    <td class="min-w-40 px-4 py-3 text-contrast uppercase">{{ hueRange }}</td>
    <td class="min-w-20 px-4 py-3 text-contrast uppercase">
      {{ peakContrast }}
    </td>
    <td
      v-for="{ name, value } in vars"
      :key="name"
      class="p-2 text-right"
      :class="
        Number(toComponents(value)[0]!.replace('%', '')) < 65
          ? 'text-white'
          : 'text-black'
      "
      :style="{
        backgroundColor: value,
      }"
    >
      <span class="sr-only">{{ name }}</span>
      <span v-if="isP3(value)" class="text-xs">P3</span>
    </td>
  </tr>
</template>

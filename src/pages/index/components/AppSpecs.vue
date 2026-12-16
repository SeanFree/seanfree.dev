<script setup lang="ts">
import IconDevelopment from '~icons/carbon/development'
import pkg from '@root/package.json'
import { useTheme } from '@/composables/useTheme'
import { computed } from 'vue'
import { hazardTape, textColor } from '@/styles/color/utilities.css'

const { name: themeName, isDark } = useTheme()

const paletteColors = [
  'bg-primary-softer',
  'bg-primary-soft',
  'bg-primary',
  'bg-primary-strong',
  'bg-primary-stronger',
  'bg-secondary-softer',
  'bg-secondary-soft',
  'bg-secondary',
  'bg-secondary-strong',
  'bg-secondary-stronger',
  'bg-neutral-softest',
  'bg-neutral-softer',
  'bg-neutral-soft',
  'bg-neutral',
  'bg-neutral-strong',
  'bg-neutral-stronger',
  'bg-neutral-strongest',
]

const specs = computed(() => [
  {
    label: 'STACK',
    description: 'Vue / TS / WebGL',
  },
  {
    label: 'VERSION',
    description: pkg.version,
  },
  {
    label: 'BUILD DATE',
    description: __BUILD_DATE__,
  },
  {
    label: 'THEME',
    description: `${themeName.value}${isDark.value ? ' (DARK)' : ''}`,
    style: 'text-primary-stronger! uppercase',
  },
])
</script>

<template>
  <div class="flex flex-col border border-primary-strong p-4 gap-4 text-sm">
    <h3 class="font-mono">
      03 //
      <span :class="textColor.contrast">SPEC [SEANFREE.DEV]</span>
    </h3>

    <div
      class="flex items-center justify-center p-4"
      :class="hazardTape['primary-strong']"
    >
      <span
        class="inline-flex gap-2 p-2 items-center justify-center bg-ground
          font-mono text-primary-strong"
      >
        <IconDevelopment />
        WORK IN PROGRESS
      </span>
    </div>

    <dl class="font-mono">
      <div
        v-for="{ label, description, style } in specs"
        :key="label"
        class="flex items-center border-b border-dashed border-primary-strong
          justify-between py-2"
      >
        <dt>{{ label }}</dt>
        <dd :class="[style, textColor.contrast]">
          {{ description }}
        </dd>
      </div>
    </dl>

    <div class="flex flex-col items-center gap-2">
      <div class="flex" aria-hidden="true">
        <div
          v-for="color in paletteColors"
          :key="color"
          class="size-4"
          :class="color"
        />
      </div>

      <p
        class="font-wildcard text-4xl tracking-wider"
        :class="textColor.contrast"
      >
        DS_CATALYST-ALPHA
      </p>
    </div>
  </div>
</template>

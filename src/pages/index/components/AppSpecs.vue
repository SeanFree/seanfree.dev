<script setup lang="ts">
import pkg from '@root/package.json'
import { computed } from 'vue'

import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import Card from '@/components/ui/Card/Card.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import { useTheme } from '@/composables/useTheme'

const { isDark, name: themeName } = useTheme()

const primaryColors = [
  'bg-primary-softer',
  'bg-primary-soft',
  'bg-primary',
  'bg-primary-strong',
  'bg-primary-stronger',
]
const secondaryColors = [
  'bg-secondary-softer',
  'bg-secondary-soft',
  'bg-secondary',
  'bg-secondary-strong',
  'bg-secondary-stronger',
]
const neutralColors = [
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
    description: 'Vue / TS / WebGL',
    label: 'STACK',
  },
  {
    description: pkg.version,
    label: 'VERSION',
  },
  {
    description: __BUILD_DATE__,
    label: 'BUILD DATE',
  },
  {
    description: `${themeName.value}${isDark.value ? ' (DARK)' : ''}`,
    label: 'THEME',
    style: 'text-primary-stronger! uppercase',
  },
])
</script>

<template>
  <Card color="primary" variant="outline">
    <template #header>
      <ConsoleLabel as="h3" variant="comment">SPEC [SEANFREE.DEV]</ConsoleLabel>
    </template>

    <div
      class="flex items-center justify-center p-4 hazard-tape-primary-strong
        [--stripes-bg:var(--color-neutral-softer)]"
    >
      <span
        class="inline-flex items-center justify-center gap-2 bg-neutral-softer
          p-2 text-center font-mono text-primary-strong"
      >
        <Icon name="terminalRectangle" size="lg" />
        WORK IN PROGRESS
      </span>
    </div>

    <dl class="font-mono">
      <div
        v-for="{ label, description, style } in specs"
        :key="label"
        class="flex items-center justify-between border-b-2 border-dashed
          border-primary-strong py-2"
      >
        <dt class="font-bold">{{ label }}</dt>
        <dd class="font-sans text-contrast" :class="style">
          {{ description }}
        </dd>
      </div>
    </dl>

    <template #footer>
      <div class="flex flex-col items-center gap-2">
        <div
          aria-hidden="true"
          class="flex flex-wrap items-center justify-center"
        >
          <div
            v-for="(colors, i) in [
              primaryColors,
              secondaryColors,
              neutralColors,
            ]"
            :key="i"
            class="flex"
          >
            <div
              v-for="color in colors"
              :key="color"
              class="size-4"
              :class="color"
            />
          </div>
        </div>

        <p
          class="font-wildcard text-3xl tracking-wider whitespace-nowrap
            text-contrast lg:text-4xl"
        >
          DS_CATALYST-ALPHA
        </p>
      </div>
    </template>
  </Card>
</template>

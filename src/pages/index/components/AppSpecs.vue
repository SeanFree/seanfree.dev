<script setup lang="ts">
import pkg from '@root/package.json'
import { useTheme } from '@/composables/useTheme'
import { computed } from 'vue'
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'
import Card from '@/components/ui/Card/Card.vue'
import Icon from '@/components/ui/Icon/Icon.vue'

const { name: themeName, isDark } = useTheme()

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
  <Card variant="outline" color="primary">
    <template #header>
      <ConsoleLabel as="h3" variant="comment">SPEC [SEANFREE.DEV]</ConsoleLabel>
    </template>

    <div
      class="flex items-center justify-center p-4 hazard-tape-primary-strong"
    >
      <span
        class="inline-flex items-center justify-center gap-2 bg-ground p-2
          text-center font-mono text-primary-strong"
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
          class="flex flex-wrap items-center justify-center"
          aria-hidden="true"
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

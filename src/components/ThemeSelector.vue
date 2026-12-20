<script setup lang="ts">
import { useTheme, type ThemeName } from '@/composables/useTheme'

import Button from './ui/Button/Button.vue'
import Popover from './ui/Popover/Popover.vue'
import Select, { type SelectOption } from './ui/Select/Select.vue'

const { setTheme, mode, name, setMode } = useTheme()

const options: SelectOption<ThemeName>[] = [
  {
    value: 'acid',
    label: 'ACID',
    className: 'text-acid-green-600 dark:text-acid-green-300',
  },
  {
    value: 'thermite',
    label: 'THERMITE',
    className: 'text-thermite-orange-600 dark:text-thermite-orange-300',
  },
  {
    value: 'voltage',
    label: 'VOLTAGE',
    className: 'text-voltage-yellow-700 dark:text-voltage-yellow-300',
  },
]
</script>

<template>
  <Popover :collision-padding="8" :padded="false" arrow>
    <template #trigger>
      <Button
        aria-label="Update theme"
        rounded
        start-icon="color"
        size="sm"
        variant="ghost"
      />
    </template>
    <div class="flex flex-col items-end gap-2 p-2">
      <label class="flex w-full flex-col gap-1">
        <span class="font-mono text-xs">THEME</span>
        <Select
          class="grow"
          :options="options"
          size="sm"
          :model-value="name"
          @update:model-value="setTheme($event! as ThemeName)"
        />
      </label>

      <div class="flex items-center">
        <Button
          type="button"
          aria-label="Dark mode"
          start-icon="dark"
          size="sm"
          :variant="mode === 'dark' ? 'solid' : 'ghost'"
          @click="setMode('dark')"
        >
          DARK
        </Button>
        <Button
          type="button"
          aria-label="Light mode"
          start-icon="light"
          size="sm"
          :variant="mode === 'light' ? 'solid' : 'ghost'"
          @click="setMode('light')"
        >
          LIGHT
        </Button>
        <Button
          type="button"
          aria-label="Dark mode"
          start-icon="contrast"
          size="sm"
          :variant="mode === 'auto' ? 'solid' : 'ghost'"
          @click="setMode('auto')"
        >
          AUTO
        </Button>
      </div>
    </div>
  </Popover>
</template>

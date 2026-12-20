<script setup lang="ts">
import { useTheme, type ThemeName } from '@/composables/useTheme'

import Button from './ui/Button/Button.vue'
import Popover from './ui/Popover/Popover.vue'
import Select, { type SelectOption } from './ui/Select/Select.vue'

const { mode, name, setMode, setTheme } = useTheme()

const options: SelectOption<ThemeName>[] = [
  {
    className: 'text-acid-green-600 dark:text-acid-green-300',
    label: 'ACID',
    value: 'acid',
  },
  {
    className: 'text-thermite-orange-600 dark:text-thermite-orange-300',
    label: 'THERMITE',
    value: 'thermite',
  },
  {
    className: 'text-voltage-yellow-700 dark:text-voltage-yellow-300',
    label: 'VOLTAGE',
    value: 'voltage',
  },
]
</script>

<template>
  <Popover arrow :collision-padding="8" :padded="false">
    <template #trigger>
      <Button
        aria-label="Update theme"
        rounded
        size="sm"
        start-icon="color"
        variant="ghost"
      />
    </template>
    <div class="flex flex-col items-end gap-2 p-2">
      <label class="flex w-full flex-col gap-1">
        <span class="font-mono text-xs">THEME</span>
        <Select
          class="grow"
          :model-value="name"
          :options="options"
          size="sm"
          @update:model-value="setTheme($event! as ThemeName)"
        />
      </label>

      <div class="flex items-center">
        <Button
          aria-label="Dark mode"
          size="sm"
          start-icon="dark"
          type="button"
          :variant="mode === 'dark' ? 'solid' : 'ghost'"
          @click="setMode('dark')"
        >
          DARK
        </Button>
        <Button
          aria-label="Light mode"
          size="sm"
          start-icon="light"
          type="button"
          :variant="mode === 'light' ? 'solid' : 'ghost'"
          @click="setMode('light')"
        >
          LIGHT
        </Button>
        <Button
          aria-label="Dark mode"
          size="sm"
          start-icon="contrast"
          type="button"
          :variant="mode === 'auto' ? 'solid' : 'ghost'"
          @click="setMode('auto')"
        >
          AUTO
        </Button>
      </div>
    </div>
  </Popover>
</template>

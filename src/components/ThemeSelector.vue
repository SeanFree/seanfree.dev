<script setup lang="ts">
import { useTheme, type ThemeName } from '@/composables/useTheme'
import Popover from './ui/Popover/Popover.vue'
import Select from './ui/Select/Select.vue'
import Button from './ui/Button/Button.vue'
import type { UiSelectOption } from '@/types/ui.ts'

const { setTheme, mode, name, setMode } = useTheme()

const options: UiSelectOption<ThemeName>[] = [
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
  <Popover>
    <template #trigger>
      <Button
        aria-label="Update theme"
        rounded
        start-icon="color"
        variant="ghost"
      />
    </template>
    <div class="flex flex-col items-end gap-4">
      <label class="flex w-full flex-col gap-1">
        <span class="font-mono text-xs">THEME</span>
        <Select
          :options="options"
          size="sm"
          :model-value="name"
          @update:model-value="setTheme($event! as ThemeName)"
        />
      </label>

      <div class="flex items-center">
        <Button
          class="mb-1 rounded-full p-1 focus-ring"
          type="button"
          aria-label="Dark mode"
          start-icon="dark"
          :variant="mode === 'dark' ? 'solid' : 'ghost'"
          @click="setMode('dark')"
        >
          DARK
        </Button>
        <Button
          class="mb-1 rounded-full p-1 focus-ring"
          type="button"
          aria-label="Light mode"
          start-icon="light"
          :variant="mode === 'light' ? 'solid' : 'ghost'"
          @click="setMode('light')"
        >
          LIGHT
        </Button>
        <Button
          class="mb-1 rounded-full p-1 focus-ring"
          type="button"
          aria-label="Dark mode"
          start-icon="contrast"
          :variant="mode === 'auto' ? 'solid' : 'ghost'"
          @click="setMode('auto')"
        >
          AUTO
        </Button>
      </div>
    </div>
  </Popover>
</template>

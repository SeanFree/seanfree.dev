<script setup lang="ts">
import { themes, useTheme } from '@/composables/useTheme'
import IconAwake from '~icons/carbon/awake'
import IconAsleep from '~icons/carbon/asleep'
import Select from './ui/Select/Select.vue'

const { setTheme, name, isDark, toggleDark } = useTheme()
</script>

<template>
  <div class="flex items-end gap-2">
    <label class="inline-flex flex-col gap-1">
      <span class="font-mono text-xs">THEME</span>
      <Select
        :options="themes"
        size="sm"
        :model-value="name"
        @update:model-value="setTheme($event!, isDark)"
      />
    </label>

    <button
      class="mb-1 rounded-full p-1 focus-ring"
      type="button"
      :aria-label="`${isDark ? 'Light' : 'Dark'} Mode`"
      @click="toggleDark"
    >
      <IconAsleep v-if="isDark" />
      <IconAwake v-else />
    </button>
  </div>
</template>

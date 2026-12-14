<script setup lang="ts">
import { themes, useTheme } from '@/composables/useTheme'
import IconAwake from '~icons/carbon/awake'
import IconAsleep from '~icons/carbon/asleep'
import Select from './ui/Select/Select.vue'

const { setTheme, name, isDark, toggleDark } = useTheme()
</script>

<template>
  <div class="flex gap-2 items-end">
    <label class="inline-flex flex-col gap-1">
      <span class="text-xs font-mono">THEME</span>
      <Select
        :options="themes"
        size="sm"
        :model-value="name"
        @update:model-value="setTheme($event!, isDark)"
      />
    </label>

    <button
      class="mb-1 focus-ring rounded-full p-1"
      type="button"
      :aria-label="`${isDark ? 'Light' : 'Dark'} Mode`"
      @click="toggleDark"
    >
      <IconAsleep v-if="isDark" />
      <IconAwake v-else />
    </button>
  </div>
</template>

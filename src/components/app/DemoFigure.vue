<script setup lang="ts">
import { type Slot } from 'vue'

import Icon from '@/components/ui/Icon/Icon.vue'

import ConsoleLabel from './ConsoleLabel.vue'

const {
  graphPaper = true,
  icon = true,
  title,
} = defineProps<{
  graphPaper?: boolean
  icon?: boolean
  tag?: string
  title: string
}>()

defineSlots<{
  default: Slot
}>()
</script>

<template>
  <figure
    class="relative flex h-full flex-col border-2 border-secondary-strong"
  >
    <div
      class="relative flex min-h-0 flex-1 flex-col overflow-hidden"
      :class="{
        'graph-paper-success': graphPaper,
      }"
    >
      <slot />
    </div>
    <figcaption
      class="flex items-center gap-2 border-t-2 border-t-secondary-strong
        bg-neutral-softer p-2 font-mono"
    >
      <Icon v-if="icon" class="text-primary-strong" name="asterisk" />
      <ConsoleLabel variant="comment">{{ title }}</ConsoleLabel>
      <div v-if="tag" class="flex w-full flex-wrap items-center justify-end">
        <span class="gap-1 font-mono text-sm text-contrast">[{{ tag }}]</span>
      </div>
    </figcaption>
  </figure>
</template>

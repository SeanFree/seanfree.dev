<script setup lang="ts">
import { type Slot } from 'vue'

import ConsoleLabel from './app/ConsoleLabel.vue'
import Icon from './ui/Icon/Icon.vue'

const { title } = defineProps<{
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
    <slot />
    <figcaption
      class="flex items-center gap-2 border-t-2 border-t-secondary-strong
        bg-neutral-softer p-2 font-mono"
    >
      <Icon name="star" class="text-primary-strong" />
      <ConsoleLabel variant="comment">{{ title }}</ConsoleLabel>
      <div class="flex w-full flex-wrap items-center justify-end">
        <span class="gap-1 font-mono text-sm text-contrast">[WebGL]</span>
      </div>
    </figcaption>
  </figure>
</template>

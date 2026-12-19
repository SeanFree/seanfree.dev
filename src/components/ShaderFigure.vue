<script setup lang="ts">
import ConsoleLabel from './ui/ConsoleLabel/ConsoleLabel.vue'
import Icon from './ui/Icon/Icon.vue'
import { type Slot } from 'vue'

const { title } = defineProps<{
  title: string
  tags?: string[]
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
      class="flex items-center gap-2 border-t-2 border-t-secondary-strong p-2
        font-mono"
    >
      <Icon name="star" class="text-primary-strong" />
      <ConsoleLabel variant="comment">{{ title }}</ConsoleLabel>
      <div
        v-if="tags?.length"
        class="flex w-full flex-wrap items-center justify-end"
      >
        <span
          v-for="tag in tags"
          :key="tag"
          class="gap-1 font-mono text-sm text-contrast"
        >
          [{{ tag }}]
        </span>
      </div>
    </figcaption>
  </figure>
</template>

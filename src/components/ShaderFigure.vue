<script setup lang="ts">
import IconBeacon from '~icons/carbon/beacon'
import { computed, type Slot } from 'vue'

const { index, title } = defineProps<{
  index: number | `${number}`
  title: string
  tags?: string[]
}>()

defineSlots<{
  default: Slot
}>()

const indexLabel = computed(() => `FIG.${String(index).padStart(2, '0')}`)
</script>

<template>
  <figure class="relative flex h-full flex-col border border-secondary-strong">
    <slot />
    <figcaption
      class="flex items-center gap-2 border-t border-t-secondary-strong p-2
        font-mono"
    >
      <IconBeacon class="block size-5 text-secondary" />
      <span class="font-mono text-sm whitespace-nowrap">
        {{ indexLabel }} //
        <span class="text-contrast">{{ title }}</span>
      </span>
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

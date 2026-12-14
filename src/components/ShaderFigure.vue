<script setup lang="ts">
import IconAsterisk from '~icons/carbon/asterisk'
import { computed, type Slot } from 'vue'

const { index, title } = defineProps<{
  index: number | `${number}`
  title: string
}>()

defineSlots<{
  default: Slot
}>()

const indexLabel = computed(() => `FIG.${String(index).padStart(2, '0')}`)
</script>

<template>
  <figure class="relative flex h-full flex-col border border-primary-softer">
    <slot />
    <figcaption
      class="flex items-center font-mono p-2 gap-2 border-t
        border-t-primary-softer"
    >
      <IconAsterisk class="block size-6 text-secondary" />
      <span class="font-mono text-sm">
        {{ indexLabel }} //
        <span class="text-white">{{ title }}</span>
      </span>
    </figcaption>
  </figure>
</template>

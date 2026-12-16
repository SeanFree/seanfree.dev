<script setup lang="ts">
import IconBeacon from '~icons/carbon/beacon'
import { computed, type Slot } from 'vue'
import { textColor } from '@/styles/color/utilities.css'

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
  <figure class="relative flex h-full flex-col border border-primary-strong">
    <slot />
    <figcaption
      class="flex items-center font-mono p-2 gap-2 border-t
        border-t-primary-strong"
    >
      <IconBeacon class="block size-5 text-secondary" />
      <span class="font-mono text-sm">
        {{ indexLabel }} //
        <span :class="textColor.contrast">{{ title }}</span>
      </span>
    </figcaption>
  </figure>
</template>

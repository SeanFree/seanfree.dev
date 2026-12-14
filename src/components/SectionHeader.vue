<script setup lang="ts">
import { computed, type Slot } from 'vue'
import IconChevronRight from '~icons/carbon/chevron-right'

const {
  as = 'h6',
  index,
  text = '',
} = defineProps<{
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  index: number | `${number}`
  text?: string
}>()

const slots = defineSlots<{
  default: Slot
  icon: Slot
}>()

if (import.meta.env.DEV && !text && !slots.default) {
  console.warn('[SectionHeader] No text or slot content provided.')
}

const indexLabel = computed(() => `${String(index).padStart(2, '0')}`)
</script>

<template>
  <component
    :is="as"
    class="w-full flex items-center font-mono mb-2 col-span-full"
  >
    <span class="text-sm whitespace-nowrap mr-2">
      {{ indexLabel }} //
      <span class="text-black dark:text-white">
        <slot>{{ text }}</slot>
      </span>
    </span>
    <span aria-hidden="true" class="h-0.5 block w-full bg-neutral" />
    <slot name="icon">
      <div class="flex items-center">
        <div v-for="n in 3" :key="n" class="not-first:-ml-3">
          <IconChevronRight class="size-5 text-primary-stronger" />
        </div>
      </div>
    </slot>
  </component>
</template>

<script setup lang="ts">
import { computed, type Slot } from 'vue'
import IconChevronRight from '~icons/carbon/chevron-right'
import ConsoleLabel from './ui/ConsoleLabel/ConsoleLabel.vue'

const {
  as = 'h6',
  divider = true,
  index,
  text = '',
} = defineProps<{
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  divider?: boolean
  index: number | `${number}`
  text?: string
}>()

const slots = defineSlots<{
  default: Slot
  end: Slot
}>()

if (import.meta.env.DEV && !text && !slots.default) {
  console.warn('[SectionHeader] No text or slot content provided.')
}

const indexLabel = computed(() => `${String(index).padStart(2, '0')}`)
</script>

<template>
  <component
    :is="as"
    class="w-full flex items-center font-mono mb-2 gap-2"
    :class="{
      'justify-between': !divider,
    }"
  >
    <ConsoleLabel variant="comment" :index="indexLabel">
      {{ text }}
    </ConsoleLabel>
    <span
      v-if="divider"
      aria-hidden="true"
      class="h-0.5 block w-full bg-neutral"
    />
    <slot name="end">
      <div class="flex items-center" aria-hidden="true">
        <div v-for="n in 3" :key="n" class="not-first:-ml-3">
          <IconChevronRight class="size-5 text-primary-strong" />
        </div>
      </div>
    </slot>
  </component>
</template>

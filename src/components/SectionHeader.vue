<script setup lang="ts">
import ConsoleLabel from './ui/ConsoleLabel/ConsoleLabel.vue'
import { type Slot } from 'vue'
import Icon from './ui/Icon/Icon.vue'

const {
  as = 'h6',
  divider = true,
  text = '',
} = defineProps<{
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  divider?: boolean
  index?: number | string
  text?: string
}>()

const slots = defineSlots<{
  default: Slot
  end: Slot
}>()

if (import.meta.env.DEV && !text && !slots.default) {
  console.warn('[SectionHeader] No text or slot content provided.')
}
</script>

<template>
  <component
    :is="as"
    class="mb-2 flex w-full items-center gap-1 font-mono"
    :class="{
      'justify-between': !divider,
    }"
  >
    <ConsoleLabel variant="comment">
      {{ text }}
    </ConsoleLabel>
    <span
      v-if="divider"
      aria-hidden="true"
      class="block h-0.5 w-full bg-neutral"
    />
    <slot name="end">
      <div class="flex items-center" aria-hidden="true">
        <div v-for="n in 3" :key="n" class="not-first:-ml-3.5">
          <Icon name="caretRight" class="size-5 text-primary-strong" />
        </div>
      </div>
    </slot>
  </component>
</template>

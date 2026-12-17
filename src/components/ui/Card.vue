<script setup lang="ts">
import { computed, type Slot } from 'vue'

interface CardTheme {
  header?: string
  body?: string
  footer?: string
}

const props = defineProps<{
  compact?: boolean
  theme?: CardTheme
}>()

const paddingClass = computed(() => (props.compact ? 'p-2' : 'p-4'))

defineSlots<{
  default: Slot
  header: Slot
  footer: Slot
}>()
</script>

<template>
  <section
    :class="compact ? 'p-1' : 'p-2'"
    class="flex flex-col rounded-xl border border-neutral-softer
      bg-neutral-softest/65 backdrop-blur-md"
  >
    <header
      v-if="$slots.header"
      :class="[
        paddingClass,
        {
          'mb-1': compact,
        },
      ]"
      class="relative rounded-lg border border-neutral-softer
        bg-neutral-softer/35"
    >
      <slot name="header" />
    </header>
    <div
      :class="{
        'p-4': !compact,
      }"
    >
      <slot />
    </div>
    <footer v-if="$slots.footer" :class="paddingClass" class="rounded-b-lg">
      <slot name="footer" />
    </footer>
  </section>
</template>

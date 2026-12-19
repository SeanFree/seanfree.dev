<script setup lang="ts">
import { computed } from 'vue'

const { as = 'span', variant = 'prompt' } = defineProps<{
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'label' | 'div' | 'span'
  variant?: 'comment' | 'prompt' | 'scope'
}>()

const separator = computed(() => {
  switch (variant) {
    case 'comment':
      return '//'
    case 'prompt':
      return '>'
    case 'scope':
      return '::'
    default:
      return '>'
  }
})
</script>

<template>
  <component :is="as" class="font-mono font-bold whitespace-nowrap">
    <span class="text-neutral-strong">
      {{ `${separator} ` }}
    </span>
    <span class="text-contrast">
      <slot />
    </span>
  </component>
</template>

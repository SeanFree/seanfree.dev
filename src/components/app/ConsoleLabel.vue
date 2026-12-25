<script setup lang="ts">
import { computed } from 'vue'

const { as = 'span', variant = 'prompt' } = defineProps<{
  as?:
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'p'
    | 'label'
    | 'div'
    | 'span'
    | 'figcaption'
  variant?: 'comment' | 'prompt' | 'scope'
}>()

const separator = computed(() => {
  switch (variant) {
    case 'comment':
      return '//'
    case 'scope':
      return '::'
    case 'prompt':
    default:
      return '>'
  }
})
</script>

<template>
  <component :is="as" class="flex items-center gap-2 font-mono font-bold">
    <span class="font-bold text-subtle">
      {{ `${separator} ` }}
    </span>
    <span class="text-contrast">
      <slot />
    </span>
  </component>
</template>

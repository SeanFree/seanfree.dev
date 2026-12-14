<script setup lang="ts">
const {
  index = '',
  as = 'span',
  variant = 'path',
} = defineProps<{
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'label' | 'div' | 'span'
  index?: string
  variant?: 'comment' | 'prompt'
}>()
</script>

<template>
  <component :is="as" class="font-mono whitespace-nowrap mr-2">
    <span class="text-neutral-strong">
      {{ `${index}${variant === 'comment' ? ' // ' : '> '}` }}
    </span>
    <span class="text-contrast">
      <slot />
    </span>
  </component>
</template>

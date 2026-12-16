<script setup lang="ts">
import { textColor } from '@/styles/color/utilities.css'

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
  <component :is="as" class="font-mono whitespace-nowrap">
    <span :class="textColor['neutral-strong']">
      {{ `${index}${variant === 'comment' ? ' // ' : '> '}` }}
    </span>
    <span :class="textColor.contrast">
      <slot />
    </span>
  </component>
</template>

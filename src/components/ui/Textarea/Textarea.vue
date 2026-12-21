<script setup lang="ts">
import { computed } from 'vue'

import { textareaStyles, type TextareaVariantProps } from './textarea.styles'

const {
  color = textareaStyles.defaultVariants.color,
  size = textareaStyles.defaultVariants.size,
  variant = textareaStyles.defaultVariants.variant,
} = defineProps<{
  color?: TextareaVariantProps['color']
  size?: TextareaVariantProps['size']
  variant?: TextareaVariantProps['variant']
}>()

const model = defineModel<string>()

const styles = computed(() => textareaStyles({ color, size, variant }))
</script>

<template>
  <!-- the consumer provides the label through id or aria-label -->
  <!-- eslint-disable-next-line vuejs-accessibility/form-control-has-label -->
  <textarea v-model="model" :class="styles" />
</template>

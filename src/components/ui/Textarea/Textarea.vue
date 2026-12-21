<script setup lang="ts">
import { computed } from 'vue'

import { useField } from '../Field/useField'
import { textareaStyles, type TextareaVariantProps } from './textarea.styles'

const {
  color = textareaStyles.defaultVariants.color,
  size,
  variant = textareaStyles.defaultVariants.variant,
} = defineProps<{
  color?: TextareaVariantProps['color']
  size?: TextareaVariantProps['size']
  variant?: TextareaVariantProps['variant']
}>()

const model = defineModel<string>()

const field = useField()

const styles = computed(() =>
  textareaStyles({
    color: field.invalid.value ? 'danger' : color,
    size: size ?? field.size.value ?? textareaStyles.defaultVariants.size,
    variant,
  }),
)
</script>

<template>
  <!-- fallthrough attrs apply after these, so the consumer's win -->
  <textarea v-bind="field.attrs.value" v-model="model" :class="styles" />
</template>

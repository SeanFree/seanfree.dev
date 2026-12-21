<script setup lang="ts">
import { computed } from 'vue'

import Button from '../Button/Button.vue'
import { useField } from '../Field/useField'
import { inputStyles, type InputVariantProps } from './input.styles'

const {
  clearable = inputStyles.defaultVariants.clearable,
  color = inputStyles.defaultVariants.color,
  size,
  variant = inputStyles.defaultVariants.variant,
} = defineProps<{
  clearable?: boolean
  color?: InputVariantProps['color']
  size?: InputVariantProps['size']
  variant?: InputVariantProps['variant']
}>()

defineOptions({ inheritAttrs: false })

const model = defineModel<string>()

const field = useField()

const currentSize = computed(
  () => size ?? field.size.value ?? inputStyles.defaultVariants.size,
)

const styles = computed(() =>
  inputStyles({
    clearable,
    color: field.invalid.value ? 'danger' : color,
    size: currentSize.value,
    variant,
  }),
)
</script>

<template>
  <div :class="styles.root()">
    <input
      v-bind="{ ...field.attrs.value, ...$attrs }"
      v-model="model"
      :class="styles.base()"
    />

    <Button
      v-if="clearable && model"
      aria-label="Clear input"
      :class="styles.clear()"
      color="neutral"
      :size="currentSize"
      start-icon="close"
      variant="ghost"
      @click="model = ''"
    />
  </div>
</template>

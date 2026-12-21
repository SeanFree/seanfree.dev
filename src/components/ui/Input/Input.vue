<script setup lang="ts">
import { computed } from 'vue'

import Button from '../Button/Button.vue'
import { inputStyles, type InputVariantProps } from './input.styles'

const {
  clearable = inputStyles.defaultVariants.clearable,
  color = inputStyles.defaultVariants.color,
  size = inputStyles.defaultVariants.size,
  variant = inputStyles.defaultVariants.variant,
} = defineProps<{
  clearable?: boolean
  color?: InputVariantProps['color']
  size?: InputVariantProps['size']
  variant?: InputVariantProps['variant']
}>()

defineOptions({ inheritAttrs: false })

const model = defineModel<string>()

const styles = computed(() => inputStyles({ clearable, color, size, variant }))
</script>

<template>
  <div :class="styles.root()">
    <input v-bind="$attrs" v-model="model" :class="styles.base()" />

    <Button
      v-if="clearable && model"
      aria-label="Clear input"
      :class="styles.clear()"
      color="neutral"
      :size
      start-icon="close"
      variant="ghost"
      @click="model = ''"
    />
  </div>
</template>

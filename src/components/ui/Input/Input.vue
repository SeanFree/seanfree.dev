<script setup lang="ts">
import { FieldControl, injectFieldRootContext } from 'reka-ui'
import { computed } from 'vue'

import Button from '../Button/Button.vue'
import { useFieldSize } from '../Field/useFieldSize'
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

// inside a Field, FieldControl wires up the id, aria and validation
const fieldContext = injectFieldRootContext(null)
const fieldSize = useFieldSize()

const currentSize = computed(
  () => size ?? fieldSize.value ?? inputStyles.defaultVariants.size,
)

const styles = computed(() =>
  inputStyles({ clearable, color, size: currentSize.value, variant }),
)
</script>

<template>
  <div :class="styles.root()">
    <FieldControl
      v-if="fieldContext"
      v-bind="$attrs"
      v-model="model"
      :class="styles.base()"
    />
    <input v-else v-bind="$attrs" v-model="model" :class="styles.base()" />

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

<script setup lang="ts">
import { FieldControl, injectFieldRootContext } from 'reka-ui'
import { computed } from 'vue'

import { useFieldSize } from '../Field/useFieldSize'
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

defineOptions({ inheritAttrs: false })

const model = defineModel<string>()

// inside a Field, FieldControl wires up the id, aria and validation
const fieldContext = injectFieldRootContext(null)
const fieldSize = useFieldSize()

const styles = computed(() =>
  textareaStyles({
    color,
    size: size ?? fieldSize.value ?? textareaStyles.defaultVariants.size,
    variant,
  }),
)
</script>

<template>
  <FieldControl
    v-if="fieldContext"
    v-bind="$attrs"
    v-model="model"
    as="textarea"
    :class="styles"
  />
  <textarea v-else v-bind="$attrs" v-model="model" :class="styles" />
</template>

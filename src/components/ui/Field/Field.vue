<script setup lang="ts">
import { FieldDescription, FieldError, FieldLabel, FieldRoot } from 'reka-ui'
import { computed } from 'vue'

import { fieldStyles, type FieldVariantProps } from './field.styles'
import { provideFieldSize } from './useFieldSize'

const {
  description,
  error,
  help,
  hint,
  label,
  name,
  required = false,
  size,
} = defineProps<{
  description?: string
  error?: boolean | string
  help?: string
  hint?: string
  label?: string
  name?: string
  required?: boolean
  size?: FieldVariantProps['size']
}>()

const slots = defineSlots<{
  default(props: { errors: string[]; invalid: boolean }): unknown
  description?(): unknown
  error?(props: { errors: string[] }): unknown
  help?(): unknown
  hint?(): unknown
  label?(): unknown
}>()

provideFieldSize(computed(() => size))

const styles = computed(() => fieldStyles({ size }))
</script>

<template>
  <FieldRoot
    v-slot="{ errors, invalid }"
    :class="styles.root()"
    :invalid="Boolean(error) || undefined"
    :name
    :required
  >
    <div
      v-if="label || slots.label || hint || slots.hint"
      :class="styles.labelWrapper()"
    >
      <FieldLabel v-if="label || slots.label" :class="styles.label()">
        <slot name="label">{{ label }}</slot>
        <span v-if="required" aria-hidden="true" :class="styles.required()">
          *
        </span>
      </FieldLabel>
      <FieldDescription
        v-if="hint || slots.hint"
        as="span"
        :class="styles.hint()"
      >
        <slot name="hint">{{ hint }}</slot>
      </FieldDescription>
    </div>

    <FieldDescription
      v-if="description || slots.description"
      :class="styles.description()"
    >
      <slot name="description">{{ description }}</slot>
    </FieldDescription>

    <slot :errors :invalid />

    <FieldError v-slot="{ errors: messages }" as="p" :class="styles.error()">
      <slot :errors="messages" name="error">
        {{ typeof error === 'string' ? error : messages[0] }}
      </slot>
    </FieldError>

    <FieldDescription
      v-if="!invalid && (help || slots.help)"
      :class="styles.help()"
    >
      <slot name="help">{{ help }}</slot>
    </FieldDescription>
  </FieldRoot>
</template>

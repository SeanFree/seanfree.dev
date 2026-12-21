<script setup lang="ts">
import { cloneVNode, computed, isVNode, useId, type VNode } from 'vue'

import { fieldStyles, type FieldVariantProps } from './field.styles'

const {
  description,
  error,
  help,
  hint,
  id,
  label,
  required = false,
  size,
} = defineProps<{
  description?: string
  error?: boolean | string
  help?: string
  hint?: string
  id?: string
  label?: string
  required?: boolean
  size?: FieldVariantProps['size']
}>()

const slots = defineSlots<{
  default(props: { error: boolean | string | undefined }): VNode[]
  description?(): unknown
  error?(props: { error: boolean | string | undefined }): unknown
  help?(): unknown
  hint?(): unknown
  label?(): unknown
}>()

const generatedId = useId()
const fieldId = computed(() => id ?? generatedId)

const styles = computed(() => fieldStyles({ size }))

const ids = computed(() => ({
  description: `${fieldId.value}-description`,
  error: `${fieldId.value}-error`,
  help: `${fieldId.value}-help`,
  hint: `${fieldId.value}-hint`,
}))

const visible = computed(() => {
  const hasError = Boolean(error) && (typeof error === 'string' || !!slots.error)

  return {
    description: Boolean(description) || !!slots.description,
    error: hasError,
    // the error replaces help text while it's shown
    help: !hasError && (Boolean(help) || !!slots.help),
    hint: Boolean(hint) || !!slots.hint,
    label: Boolean(label) || !!slots.label,
  }
})

const describedBy = computed(
  () =>
    (['error', 'hint', 'description', 'help'] as const)
      .reduce<string[]>((acc, key) => {
        if (visible.value[key]) acc.push(ids.value[key])

        return acc
      }, [])
      .join(' ') || undefined,
)

const controlAttrs = computed(() => ({
  'aria-describedby': describedBy.value,
  'aria-invalid': error ? true : undefined,
  id: fieldId.value,
  ...(error && { color: 'danger' }),
  ...(size && { size }),
}))

// adds the field's id, aria and error state to the slotted input
const Control = () =>
  (slots.default({ error }) ?? []).map((vnode) =>
    isVNode(vnode) && typeof vnode.type !== 'symbol'
      ? cloneVNode(vnode, controlAttrs.value)
      : vnode,
  )
</script>

<template>
  <div :class="styles.root()">
    <div
      v-if="visible.label || visible.hint"
      :class="styles.labelWrapper()"
    >
      <label v-if="visible.label" :class="styles.label()" :for="fieldId">
        <slot name="label">{{ label }}</slot>
        <span v-if="required" aria-hidden="true" :class="styles.required()">
          *
        </span>
      </label>
      <span v-if="visible.hint" :id="ids.hint" :class="styles.hint()">
        <slot name="hint">{{ hint }}</slot>
      </span>
    </div>

    <p
      v-if="visible.description"
      :id="ids.description"
      :class="styles.description()"
    >
      <slot name="description">{{ description }}</slot>
    </p>

    <Control />

    <p v-if="visible.error" :id="ids.error" :class="styles.error()">
      <slot :error name="error">{{ error }}</slot>
    </p>
    <p v-else-if="visible.help" :id="ids.help" :class="styles.help()">
      <slot name="help">{{ help }}</slot>
    </p>
  </div>
</template>

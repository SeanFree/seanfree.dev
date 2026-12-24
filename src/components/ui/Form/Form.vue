<script setup lang="ts">
import type { Slot } from 'vue'

import { FormRoot, type FormRootProps } from 'reka-ui'
import { computed, getCurrentInstance, useTemplateRef } from 'vue'

import { formStyles } from './form.styles'

const { errors, validationMode = 'onSubmit' } = defineProps<{
  errors?: FormRootProps['errors']
  validationMode?: FormRootProps['validationMode']
}>()

defineSlots<{
  default?: Slot
}>()

const emit = defineEmits<{
  formSubmit: [values: Record<string, unknown>, event: SubmitEvent]
  submit: [event: SubmitEvent]
}>()

const root = useTemplateRef<InstanceType<typeof FormRoot>>('root')

const hasFormSubmitListener = Boolean(
  getCurrentInstance()?.vnode.props?.onFormSubmit,
)

const listeners = computed(() => ({
  onSubmit: (event: SubmitEvent) => emit('submit', event),
  ...(hasFormSubmitListener && {
    onFormSubmit: (values: Record<string, unknown>, event: SubmitEvent) =>
      emit('formSubmit', values, event),
  }),
}))

defineExpose({
  validate: (fieldName?: string) => root.value?.validate(fieldName) ?? false,
})
</script>

<template>
  <FormRoot
    ref="root"
    v-bind="listeners"
    :class="formStyles()"
    :errors
    :validation-mode
  >
    <slot />
  </FormRoot>
</template>

import {
  computed,
  inject,
  provide,
  type ComputedRef,
  type InjectionKey,
} from 'vue'

import type { FieldVariantProps } from './field.styles'

export interface FieldContext {
  describedBy?: string
  id: string
  invalid: boolean
  size?: FieldVariantProps['size']
}

const fieldKey: InjectionKey<ComputedRef<FieldContext>> = Symbol('field')

export const provideField = (context: ComputedRef<FieldContext>) =>
  provide(fieldKey, context)

/**
 * Reads the surrounding Field, if any. Controls bind `attrs` before their
 * own `$attrs` and fall back to `size`, so explicit values on the control win.
 */
export const useField = () => {
  const field = inject(fieldKey, undefined)

  return {
    attrs: computed(() =>
      field
        ? {
            'aria-describedby': field.value.describedBy,
            'aria-invalid': field.value.invalid || undefined,
            id: field.value.id,
          }
        : {},
    ),
    invalid: computed(() => field?.value.invalid ?? false),
    size: computed(() => field?.value.size),
  }
}

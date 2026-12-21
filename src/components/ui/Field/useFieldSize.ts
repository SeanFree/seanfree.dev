import {
  computed,
  inject,
  provide,
  type ComputedRef,
  type InjectionKey,
} from 'vue'

import type { FieldVariantProps } from './field.styles'

type FieldSize = FieldVariantProps['size']

const fieldSizeKey: InjectionKey<ComputedRef<FieldSize>> = Symbol('fieldSize')

export const provideFieldSize = (size: ComputedRef<FieldSize>) =>
  provide(fieldSizeKey, size)

// the surrounding Field's size, for controls that don't set their own
export const useFieldSize = () =>
  inject(
    fieldSizeKey,
    computed(() => undefined),
  )

<script setup lang="ts" generic="T extends string | number | null">
import {
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from 'reka-ui'
import { computed } from 'vue'

import Button from '../Button/Button.vue'
import { useField } from '../Field/useField'
import Icon from '../Icon/Icon.vue'
import { selectStyles, type SelectVariantProps } from './select.styles'

export interface SelectOption<T = string> {
  className?: string
  label: string
  value: T
}

const {
  clearable = selectStyles.defaultVariants.clearable,
  color = selectStyles.defaultVariants.color,
  options,
  placeholder = '',
  size,
  variant = selectStyles.defaultVariants.variant,
} = defineProps<{
  clearable?: boolean
  color?: SelectVariantProps['color']
  options: T[] | SelectOption<T>[]
  placeholder?: string
  size?: SelectVariantProps['size']
  variant?: SelectVariantProps['variant']
}>()

defineOptions({ inheritAttrs: false })

const model = defineModel<T>()

const field = useField()

const currentSize = computed(
  () => size ?? field.size.value ?? selectStyles.defaultVariants.size,
)

const styles = computed(() =>
  selectStyles({
    clearable,
    color: field.invalid.value ? 'danger' : color,
    size: currentSize.value,
    variant,
  }),
)

const items = computed(() =>
  options.map((option) =>
    typeof option === 'object' && option !== null
      ? option
      : { label: String(option), value: option },
  ),
)
</script>

<template>
  <SelectRoot v-model="model">
    <div :class="styles.root()">
      <SelectTrigger
        v-bind="{ ...field.attrs.value, ...$attrs }"
        :class="[styles.base(), styles.trigger()]"
      >
        <SelectValue :class="styles.value()" :placeholder />
        <Icon :class="styles.icon()" name="caretDown" :size="currentSize" />
      </SelectTrigger>

      <Button
        v-if="clearable && model !== undefined"
        aria-label="Clear selection"
        :class="styles.clear()"
        color="neutral"
        :size="currentSize"
        start-icon="close"
        variant="ghost"
        @click="model = undefined"
      />
    </div>

    <SelectPortal>
      <SelectContent
        :class="[styles.base(), styles.content()]"
        position="popper"
        :side-offset="4"
      >
        <SelectViewport :class="styles.viewport()">
          <SelectItem
            v-for="option in items"
            :key="String(option.value)"
            :class="[styles.item(), option.className]"
            :value="option.value"
          >
            <SelectItemText :class="styles.itemText()">
              {{ option.label }}
            </SelectItemText>

            <SelectItemIndicator :class="styles.itemIndicator()">
              <Icon name="check" />
            </SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>

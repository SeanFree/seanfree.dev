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
import Icon from '../Icon/Icon.vue'
import { selectStyles, type SelectVariantProps } from './select.styles'

export interface SelectOption<T = string> {
  label: string
  value: T
  className?: string
}

const {
  clearable = selectStyles.defaultVariants.clearable,
  color = selectStyles.defaultVariants.color,
  options,
  placeholder = '',
  size = selectStyles.defaultVariants.size,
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

const styles = computed(() => selectStyles({ clearable, color, size, variant }))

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
      <SelectTrigger v-bind="$attrs" :class="[styles.base(), styles.trigger()]">
        <SelectValue :class="styles.value()" :placeholder />
        <Icon name="caretDown" :class="styles.icon()" :size />
      </SelectTrigger>

      <Button
        v-if="clearable && model !== undefined"
        :class="styles.clear()"
        variant="ghost"
        color="neutral"
        :size
        start-icon="close"
        aria-label="Clear selection"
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

<script setup lang="ts" generic="T extends string | number | null">
import { computed } from 'vue'
import IconChevronDown from '~icons/carbon/chevron-down'
import IconCheckmark from '~icons/carbon/checkmark'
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
import { useSelectStyles, type SelectVariantProps } from './select.styles'
import type { UiSelectOption } from '@/types/ui.ts'

const {
  color = 'secondary',
  options,
  placeholder = '',
  size = 'md',
} = defineProps<{
  color?: SelectVariantProps['color']
  options: T[] | UiSelectOption<T>[]
  placeholder?: string
  size?: SelectVariantProps['size']
}>()

defineOptions({ inheritAttrs: false })

const model = defineModel<T>()

const styles = useSelectStyles(() => ({ color, size }))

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
    <SelectTrigger v-bind="$attrs" :class="[styles.base(), styles.trigger()]">
      <SelectValue :class="styles.value()" :placeholder />
      <IconChevronDown :class="styles.icon()" />
    </SelectTrigger>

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
              <IconCheckmark />
            </SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>

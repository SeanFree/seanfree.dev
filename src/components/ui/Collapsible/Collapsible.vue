<script setup lang="ts">
import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
  type CollapsibleRootProps,
} from 'reka-ui'
import { computed } from 'vue'
import { collapsibleStyles } from './collapsible.styles.ts'
import Icon from '../Icon/Icon.vue'

import type { Slot } from 'vue'

defineProps<{
  /** @displayType 'div' | 'span' | 'section' | 'undefined' */
  as?: CollapsibleRootProps['as']
  title?: string
  defaultOpen?: boolean
}>()

defineSlots<{
  default: Slot
  title: Slot
}>()

const styles = computed(() => collapsibleStyles())
</script>

<template>
  <CollapsibleRoot :as :default-open="defaultOpen">
    <CollapsibleTrigger :class="styles.trigger()">
      <slot name="title">{{ title }}</slot>
      <Icon name="caretDown" :class="styles.icon()" />
    </CollapsibleTrigger>
    <CollapsibleContent :class="styles.content()">
      <slot />
    </CollapsibleContent>
  </CollapsibleRoot>
</template>

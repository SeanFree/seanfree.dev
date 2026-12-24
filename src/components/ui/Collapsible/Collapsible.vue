<script setup lang="ts">
import type { Slot } from 'vue'

import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
  type CollapsibleRootProps,
} from 'reka-ui'
import { computed } from 'vue'

import Icon from '../Icon/Icon.vue'
import { collapsibleStyles } from './collapsible.styles.ts'

defineProps<{
  /** @displayType 'div' | 'span' | 'section' | 'undefined' */
  as?: CollapsibleRootProps['as']
  defaultOpen?: boolean
  title?: string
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
      <Icon :class="styles.icon()" name="caretDown" />
    </CollapsibleTrigger>
    <CollapsibleContent :class="styles.content()">
      <slot />
    </CollapsibleContent>
  </CollapsibleRoot>
</template>

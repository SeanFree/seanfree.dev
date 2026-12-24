<script setup lang="ts">
import type { TooltipContentProps } from 'reka-ui'
import type { Slot } from 'vue'

import {
  TooltipArrow,
  TooltipContent,
  TooltipPortal,
  TooltipRoot,
  TooltipTrigger,
} from 'reka-ui'

import { tooltipStyles } from './tooltip.styles'

const { side = 'bottom' } = defineProps<{
  content?: string
  side?: TooltipContentProps['side']
}>()

defineOptions({ inheritAttrs: false })

defineSlots<{
  content?: Slot
  default?: Slot
}>()

const styles = tooltipStyles()
</script>

<template>
  <TooltipRoot>
    <TooltipTrigger as-child v-bind="$attrs">
      <slot />
    </TooltipTrigger>

    <TooltipPortal>
      <TooltipContent :class="styles.content()" :side>
        <slot name="content">{{ content }}</slot>

        <TooltipArrow :class="styles.arrow()" />
      </TooltipContent>
    </TooltipPortal>
  </TooltipRoot>
</template>

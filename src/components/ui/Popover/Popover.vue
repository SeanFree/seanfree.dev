<script setup lang="ts">
import type { PopoverContentProps } from 'reka-ui'
import type { Slot } from 'vue'

import {
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from 'reka-ui'
import { computed } from 'vue'

import Button from '../Button/Button.vue'
import { popoverStyles, type PopoverVariantProps } from './popover.styles'

const {
  align = 'center',
  alignOffset = 0,
  arrow = false,
  collisionPadding = 0,
  name,
  padded = popoverStyles.defaultVariants.padded,
  reference,
  showCloseButton = false,
  side = 'bottom',
  sideOffset = 0,
} = defineProps<{
  align?: PopoverContentProps['align']
  alignOffset?: number
  arrow?: boolean
  collisionPadding?: number
  glass?: boolean
  name?: string
  padded?: PopoverVariantProps['padded']
  reference?: PopoverContentProps['reference'] | null
  showCloseButton?: boolean
  side?: PopoverContentProps['side']
  sideOffset?: number
}>()

defineOptions({ inheritAttrs: false })

defineSlots<{
  default?: Slot
  trigger?: Slot
}>()

const styles = computed(() => popoverStyles({ padded }))

const keepOpen = (event: Event) => {
  const target = event.target as Element
  const selector = `[data-keep-popovers], [data-keep-popovers~="${name}"]`

  if (target.closest(selector)) event.preventDefault()
}
</script>

<template>
  <PopoverRoot>
    <PopoverTrigger as-child>
      <slot name="trigger" />
    </PopoverTrigger>

    <PopoverPortal>
      <PopoverContent
        v-bind="$attrs"
        :collision-padding
        :class="styles.content()"
        :side
        :align
        :side-offset
        :align-offset
        :reference="reference ?? undefined"
        @interact-outside="keepOpen"
      >
        <slot />

        <PopoverClose v-if="showCloseButton" as-child>
          <Button
            :class="styles.close()"
            aria-label="Close"
            color="primary"
            variant="ghost"
            start-icon="close"
            size="sm"
            rounded
          />
        </PopoverClose>

        <PopoverArrow v-if="arrow" :class="styles.arrow()" />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>

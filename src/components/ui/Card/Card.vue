<script setup lang="ts">
import { computed, type Slot } from 'vue'

import { cardStyles, type CardVariantProps } from './card.styles'

const {
  as = 'div',
  color = cardStyles.defaultVariants.color,
  compact = cardStyles.defaultVariants.compact,
  footerDivider = cardStyles.defaultVariants.withFooterDivider,
  headerDivider = cardStyles.defaultVariants.withHeaderDivider,
  variant = cardStyles.defaultVariants.variant,
} = defineProps<{
  as?: 'div' | 'article' | 'figure' | 'section'
  color?: CardVariantProps['color']
  compact?: boolean
  footerDivider?: boolean
  headerDivider?: boolean
  variant?: CardVariantProps['variant']
}>()

defineSlots<{
  default: Slot
  footer: Slot
  header: Slot
}>()

const styles = computed(() =>
  cardStyles({
    color,
    compact,
    variant,
    withFooterDivider: footerDivider,
    withHeaderDivider: headerDivider,
  }),
)
</script>

<template>
  <component :is="as" :class="styles.base()">
    <div v-if="$slots.header" :class="styles.header()">
      <slot name="header" />
    </div>
    <div :class="styles.body()">
      <slot />
    </div>
    <div v-if="$slots.footer" :class="styles.footer()">
      <slot name="footer" />
    </div>
  </component>
</template>

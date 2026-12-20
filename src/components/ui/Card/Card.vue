<script setup lang="ts">
import { computed, type Slot } from 'vue'

import { cardStyles, type CardVariantProps } from './card.styles'

const {
  as = 'div',
  color = cardStyles.defaultVariants.color,
  compact = cardStyles.defaultVariants.compact,
  headerDivider = cardStyles.defaultVariants.withHeaderDivider,
  footerDivider = cardStyles.defaultVariants.withFooterDivider,
  variant = cardStyles.defaultVariants.variant,
} = defineProps<{
  as?: 'div' | 'article' | 'figure' | 'section'
  color?: CardVariantProps['color']
  compact?: boolean
  headerDivider?: boolean
  footerDivider?: boolean
  variant?: CardVariantProps['variant']
}>()

defineSlots<{
  header: Slot
  default: Slot
  footer: Slot
}>()

const styles = computed(() =>
  cardStyles({
    color,
    compact,
    variant,
    withHeaderDivider: headerDivider,
    withFooterDivider: footerDivider,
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

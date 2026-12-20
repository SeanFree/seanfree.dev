<script setup lang="ts">
import type { Slot } from 'vue'
import type { RouterLinkProps } from 'vue-router'

import { linkStyles, type LinkVariantProps } from './link.styles'

const {
  as = 'a',
  active = false,
  to = '#',
  color = linkStyles.defaultVariants.color,
  rounded = linkStyles.defaultVariants.rounded,
  size = linkStyles.defaultVariants.size,
  variant = linkStyles.defaultVariants.variant,
} = defineProps<{
  as?: 'a' | 'RouterLink'
  active?: boolean
  to?: RouterLinkProps['to']
  color?: LinkVariantProps['color']
  rounded?: boolean
  size?: LinkVariantProps['size']
  variant?: LinkVariantProps['variant']
}>()

defineSlots<{
  default: Slot
}>()
</script>

<template>
  <component
    :is="as"
    :data-active="active"
    :class="linkStyles({ color, rounded, size, variant })"
    v-bind="{ ...(as === 'a' ? { href: to } : { to }), ...$attrs }"
  >
    <slot />
  </component>
</template>

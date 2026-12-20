<script setup lang="ts">
import type { Slot } from 'vue'
import type { RouterLinkProps } from 'vue-router'

import { linkStyles, type LinkVariantProps } from './link.styles'

const {
  active = false,
  as = 'a',
  color = linkStyles.defaultVariants.color,
  rounded = linkStyles.defaultVariants.rounded,
  size = linkStyles.defaultVariants.size,
  to = '#',
  variant = linkStyles.defaultVariants.variant,
} = defineProps<{
  active?: boolean
  as?: 'a' | 'RouterLink'
  color?: LinkVariantProps['color']
  rounded?: boolean
  size?: LinkVariantProps['size']
  to?: RouterLinkProps['to']
  variant?: LinkVariantProps['variant']
}>()

defineSlots<{
  default: Slot
}>()
</script>

<template>
  <component
    :is="as"
    :class="linkStyles({ color, rounded, size, variant })"
    :data-active="active"
    v-bind="{ ...(as === 'a' ? { href: to } : { to }), ...$attrs }"
  >
    <slot />
  </component>
</template>

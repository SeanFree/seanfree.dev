<script setup lang="ts">
import type { Slot } from 'vue'
import { linkStyles, type LinkVariantProps } from './link.styles'
import type { RouterLinkProps } from 'vue-router'

const {
  as = 'a',
  active = false,
  to = '#',
  color = 'secondary',
  rounded = false,
  size = 'md',
  variant = 'ghost',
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

<script setup lang="ts">
import type { Slot } from 'vue'
import { useLinkStyles, type LinkVariantProps } from './link.styles'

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
  to?: string
  color?: LinkVariantProps['color']
  rounded?: boolean
  size?: LinkVariantProps['size']
  variant?: LinkVariantProps['variant']
}>()

defineSlots<{
  default: Slot
}>()

const styles = useLinkStyles(() => ({ color, rounded, size, variant }))
</script>

<template>
  <component
    :is="as"
    :data-active="active"
    :class="styles"
    v-bind="{ ...(as === 'a' ? { href: to } : { to }), ...$attrs }"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { useLinkStyles, type LinkVariantProps } from './link.styles'

const {
  as = 'a',
  active = false,
  to = '#',
  color = 'secondary',
  variant = 'ghost',
} = defineProps<{
  as?: 'a' | 'RouterLink'
  active?: boolean
  to?: string
  color?: LinkVariantProps['color']
  variant?: LinkVariantProps['variant']
}>()

const styles = useLinkStyles(() => ({ color, variant }))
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

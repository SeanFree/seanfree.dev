<script setup lang="ts">
import { linkStyles, type LinkVariants } from './link.css'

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
  color?: LinkVariants['color']
  variant?: LinkVariants['variant']
}>()
</script>

<template>
  <component
    :is="as"
    :data-active="active"
    :class="linkStyles({ color, variant })"
    v-bind="{ ...(as === 'a' ? { href: to } : { to }), ...$attrs }"
  >
    <slot />
  </component>
</template>

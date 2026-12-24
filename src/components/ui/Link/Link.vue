<script setup lang="ts">
import type { Slot } from 'vue'
import type { RouterLinkProps } from 'vue-router'

import type { IconName } from '../Icon/icons'

import Icon from '../Icon/Icon.vue'
import { linkStyles, type LinkVariantProps } from './link.styles'

const {
  active = false,
  as = 'a',
  color = linkStyles.defaultVariants.color,
  endIcon,
  rounded = linkStyles.defaultVariants.rounded,
  size = linkStyles.defaultVariants.size,
  startIcon,
  to = '#',
  variant = linkStyles.defaultVariants.variant,
} = defineProps<{
  active?: boolean
  as?: 'a' | 'RouterLink'
  color?: LinkVariantProps['color']
  /** @displayType IconName */
  endIcon?: IconName
  rounded?: boolean
  size?: LinkVariantProps['size']
  /** @displayType IconName */
  startIcon?: IconName
  to?: RouterLinkProps['to']
  variant?: LinkVariantProps['variant']
}>()

const slots = defineSlots<{
  default?: Slot
}>()

const styles = () => {
  const iconOnly = !slots.default && !!(endIcon || startIcon)

  return linkStyles({
    color,
    endIcon: !!endIcon || iconOnly,
    rounded,
    size,
    startIcon: !!startIcon || iconOnly,
    variant,
  })
}
</script>

<template>
  <component
    :is="as"
    :class="styles()"
    :data-active="active"
    v-bind="{ ...(as === 'a' ? { href: to } : { to }), ...$attrs }"
  >
    <Icon v-if="startIcon" :name="startIcon" :size />
    <slot />
    <Icon v-if="endIcon" :name="endIcon" :size />
  </component>
</template>

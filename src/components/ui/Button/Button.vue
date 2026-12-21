<script setup lang="ts">
import { type Slot } from 'vue'
import { type RouterLinkProps } from 'vue-router'

import type { IconName } from '../Icon/icons'

import Icon from '../Icon/Icon.vue'
import { buttonStyles, type ButtonVariantProps } from './button.styles'

const {
  color = buttonStyles.defaultVariants.color,
  endIcon,
  rounded = buttonStyles.defaultVariants.rounded,
  size = buttonStyles.defaultVariants.size,
  startIcon,
  type = 'button',
  variant = buttonStyles.defaultVariants.variant,
} = defineProps<{
  color?: ButtonVariantProps['color']
  /** @displayType IconName */
  endIcon?: IconName
  href?: string
  rounded?: boolean
  size?: ButtonVariantProps['size']
  /** @displayType IconName */
  startIcon?: IconName
  /** @displayType RouteLocationRaw */
  to?: RouterLinkProps['to']
  type?: HTMLButtonElement['type']
  variant?: ButtonVariantProps['variant']
}>()

const slots = defineSlots<{
  default?: Slot
}>()

const styles = () => {
  const iconOnly = !slots.default && !!(endIcon || startIcon)

  return buttonStyles({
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
  <button :class="styles()" :href :to :type="href || to ? undefined : type">
    <Icon v-if="startIcon" :name="startIcon" :size />
    <slot />
    <Icon v-if="endIcon" :name="endIcon" :size />
  </button>
</template>

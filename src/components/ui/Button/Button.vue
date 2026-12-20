<script setup lang="ts">
import { computed, type Slot } from 'vue'
import { RouterLink, type RouterLinkProps } from 'vue-router'

import type { IconName } from '../Icon/icons'

import Icon from '../Icon/Icon.vue'
import { buttonStyles, type ButtonVariantProps } from './button.styles'

const {
  color = buttonStyles.defaultVariants.color,
  endIcon,
  href,
  rounded = buttonStyles.defaultVariants.rounded,
  size = buttonStyles.defaultVariants.size,
  startIcon,
  to,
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

const tag = computed(() => (href ? 'a' : to ? RouterLink : 'button'))

const iconOnly = computed(() => !slots.default && !!(endIcon || startIcon))

const styles = computed(() =>
  buttonStyles({
    color,
    endIcon: !!endIcon || iconOnly.value,
    rounded,
    size,
    startIcon: !!startIcon || iconOnly.value,
    variant,
  }),
)
</script>

<template>
  <component
    :is="tag"
    :class="styles"
    :href
    :to
    :type="href || to ? undefined : type"
  >
    <Icon v-if="startIcon" :name="startIcon" :size />
    <slot />
    <Icon v-if="endIcon" :name="endIcon" :size />
  </component>
</template>

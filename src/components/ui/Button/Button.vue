<script setup lang="ts">
import { computed, type Slot } from 'vue'
import { RouterLink, type RouterLinkProps } from 'vue-router'

import type { IconName } from '../Icon/icons'

import Icon from '../Icon/Icon.vue'
import { buttonStyles, type ButtonVariantProps } from './button.styles'

const {
  variant = buttonStyles.defaultVariants.variant,
  color = buttonStyles.defaultVariants.color,
  rounded = buttonStyles.defaultVariants.rounded,
  startIcon,
  endIcon,
  to,
  type = 'button',
  size = buttonStyles.defaultVariants.size,
} = defineProps<{
  variant?: ButtonVariantProps['variant']
  color?: ButtonVariantProps['color']
  rounded?: boolean
  /** @displayType IconName */
  startIcon?: IconName
  /** @displayType IconName */
  endIcon?: IconName
  /** @displayType RouteLocationRaw */
  to?: RouterLinkProps['to']
  type?: HTMLButtonElement['type']
  size?: ButtonVariantProps['size']
}>()

const slots = defineSlots<{
  default?: Slot
}>()

const tag = computed(() => (to ? RouterLink : 'button'))

const iconOnly = computed(() => !slots.default && !!(endIcon || startIcon))

const styles = computed(() =>
  buttonStyles({
    variant,
    color,
    size,
    rounded,
    startIcon: !!startIcon || iconOnly.value,
    endIcon: !!endIcon || iconOnly.value,
  }),
)
</script>

<template>
  <component :is="tag" :type="to ? undefined : type" :to :class="styles">
    <Icon v-if="startIcon" :name="startIcon" :size />
    <slot />
    <Icon v-if="endIcon" :name="endIcon" :size />
  </component>
</template>

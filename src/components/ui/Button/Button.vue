<script setup lang="ts">
import { computed, type Slot } from 'vue'
import Icon from '../Icon/Icon.vue'
import type { IconName } from '../Icon/icons'
import { buttonStyles, type ButtonVariantProps } from './button.styles'

const {
  variant = buttonStyles.defaultVariants.variant,
  color = buttonStyles.defaultVariants.color,
  rounded = buttonStyles.defaultVariants.rounded,
  startIcon,
  endIcon,
  href,
  type = 'button',
  size = buttonStyles.defaultVariants.size,
} = defineProps<{
  variant?: ButtonVariantProps['variant']
  color?: ButtonVariantProps['color']
  rounded?: boolean
  startIcon?: IconName
  endIcon?: IconName
  href?: string
  type?: HTMLButtonElement['type']
  size?: ButtonVariantProps['size']
}>()

const slots = defineSlots<{
  default?: Slot
}>()

const tag = computed(() => (href ? 'a' : 'button'))

const iconOnly = computed(() => !slots.default && !!(endIcon || startIcon))

const styles = computed(() =>
  buttonStyles({ variant, color, size, rounded, iconOnly: iconOnly.value }),
)
</script>

<template>
  <component :is="tag" :type="href ? undefined : type" :href :class="styles">
    <Icon v-if="startIcon" :name="startIcon" :size />
    <slot />
    <Icon v-if="endIcon" :name="endIcon" :size />
  </component>
</template>

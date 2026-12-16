<script setup lang="ts">
import { computed, useAttrs, type ButtonHTMLAttributes, type Slot } from 'vue'
import { buttonStyles, type ButtonVariantProps } from './button.styles'

const {
  variant = 'solid',
  color = 'primary',
  rounded = false,
  startIcon,
  endIcon,
  size = 'md',
} = defineProps<{
  variant?: ButtonVariantProps['variant']
  color?: ButtonVariantProps['color']
  rounded?: boolean
  startIcon?: string
  endIcon?: string
  size?: ButtonVariantProps['size']
}>()

const slots = defineSlots<{
  default: Slot
}>()

const attrs = useAttrs() as Partial<ButtonHTMLAttributes>

const iconOnly = computed(() => !slots.default && !!(endIcon || startIcon))
</script>

<template>
  <button
    :class="buttonStyles({ variant, color, size, rounded, iconOnly })"
    v-bind="attrs"
  >
    <i v-if="startIcon" :class="startIcon" class="ph" />
    <slot />
    <i v-if="endIcon" :class="endIcon" class="ph" />
  </button>
</template>

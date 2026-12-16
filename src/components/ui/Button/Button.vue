<script setup lang="ts">
import { computed, useAttrs, type ButtonHTMLAttributes, type Slot } from 'vue'
import { buttonStyles, type ButtonVariants } from './button.css'

const {
  variant = 'solid',
  color = 'primary',
  rounded = false,
  startIcon,
  endIcon,
  size = 'md',
} = defineProps<{
  variant?: ButtonVariants['variant']
  color?: ButtonVariants['color']
  rounded?: boolean
  startIcon?: string
  endIcon?: string
  size?: ButtonVariants['size']
}>()

const slots = defineSlots<{
  default: Slot
}>()

const attrs = useAttrs() as Partial<ButtonHTMLAttributes>

const iconOnly = computed(() => !slots.default && !!(endIcon || startIcon))
</script>

<template>
  <button
    :class="[
      buttonStyles({
        variant,
        color,
        size,
        rounded,
        iconOnly,
      }),
    ]"
    v-bind="attrs"
  >
    <i v-if="startIcon" :class="[startIcon]" class="ph" />
    <slot />
    <i v-if="endIcon" :class="[endIcon]" class="ph" />
  </button>
</template>

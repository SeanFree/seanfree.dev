<script setup lang="ts">
import { computed } from 'vue'

import { iconStyles, type IconVariantProps } from './icon.styles'
import { icons, type IconName } from './icons'

const { size = iconStyles.defaultVariants.size, name } = defineProps<{
  size?: IconVariantProps['size']
  name: IconName
}>()

const styles = computed(() => iconStyles({ size }))
</script>

<template>
  <component :is="icons[name]" :class="styles" aria-hidden="true" />
</template>

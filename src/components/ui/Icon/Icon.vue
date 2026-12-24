<script setup lang="ts">
import { computed } from 'vue'

import { iconStyles, type IconVariantProps } from './icon.styles'
import { icons, type IconName } from './icons'

const { name, size = iconStyles.defaultVariants.size } = defineProps<{
  name: IconName
  size?: IconVariantProps['size']
}>()

const styles = computed(() => iconStyles({ size }))
</script>

<template>
  <component :is="icons[name]" aria-hidden="true" :class="styles" />
</template>

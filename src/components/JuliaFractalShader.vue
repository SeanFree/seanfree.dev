<script setup lang="ts">
import { useThemeColors } from '@/composables/useThemeColors.ts'
import julia from '@/shaders/julia.frag'
import vert from '@/shaders/main.vert'

import ShaderPanel from './ShaderPanel.vue'

const colors = useThemeColors()
</script>

<template>
  <ShaderPanel
    :animate="false"
    :frag-source="julia"
    title="JULIA"
    :uniforms="{
      uColorPrimary: {
        type: '3fv',
        value: colors.primary.base,
      },
      uColorSecondary: {
        type: '3fv',
        value: colors.secondary.base,
      },
    }"
    :vert-source="vert"
  />
</template>

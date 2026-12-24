<script setup lang="ts">
import { useThemeColors } from '@/composables/useThemeColors.ts'
import vert from '@/shaders/main.vert'
import mandelbrot from '@/shaders/mandelbrot.frag'

import ShaderPanel from './ShaderPanel.vue'

const colors = useThemeColors()
</script>

<template>
  <ShaderPanel
    :animate="false"
    :frag-source="mandelbrot"
    title="MANDELBROT"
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

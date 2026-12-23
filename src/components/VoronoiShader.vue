<script setup lang="ts">
import { useThemeColors } from '@/composables/useThemeColors.ts'
import vert from '@/shaders/main.vert'
import voronoi from '@/shaders/voronoi.frag'

import ShaderPanel from './ShaderPanel.vue'

const colors = useThemeColors()
</script>

<template>
  <ShaderPanel
    :frag-source="voronoi"
    title="VORONOI"
    :uniforms="{
      uColorCell: {
        type: '3fv',
        value: [1, 1, 1],
      },
      uColorLines: {
        type: '3fv',
        value: colors.secondary.strong,
      },
    }"
    :vert-source="vert"
  />
</template>

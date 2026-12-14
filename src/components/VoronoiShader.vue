<script setup lang="ts">
import ShaderPanel from './ShaderPanel.vue'
import voronoi from '@/shaders/voronoi.frag'
import vert from '@/shaders/main.vert'
</script>

<template>
  <ShaderPanel
    :vert-source="vert"
    :frag-source="voronoi"
    :uniforms="{
      uColorPrimary: {
        type: '3fv',
        value: [1, 1, 1],
      },
      uColorSecondary: {
        type: '3fv',
        value: [0, 0, 0],
      },
    }"
  />
</template>

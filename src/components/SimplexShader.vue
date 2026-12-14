<script setup lang="ts">
import ShaderPanel from './ShaderPanel.vue'
import simplex from '@/shaders/simplex.frag'
import vert from '@/shaders/main.vert'
</script>

<template>
  <ShaderPanel
    :vert-source="vert"
    :frag-source="simplex"
    :uniforms="{
      uColorPrimary: {
        type: '3fv',
        value: [110 / 255, 204 / 255, 0],
      },
      uColorSecondary: {
        type: '3fv',
        value: [174 / 255, 53 / 255, 249 / 255],
      },
    }"
  />
</template>

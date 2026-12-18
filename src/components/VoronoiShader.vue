<script setup lang="ts">
import { ref } from 'vue'
import ShaderPanel from './ShaderPanel.vue'
import voronoi from '@/shaders/voronoi.frag'
import vert from '@/shaders/main.vert'
import { readThemeColor } from './utils.ts'
import { useMutationObserver } from '@vueuse/core'

const colorLines = ref<[number, number, number]>()

const updateColor = () => {
  colorLines.value = readThemeColor('--color-secondary-soft')
}

updateColor()

useMutationObserver(document.documentElement, updateColor, {
  attributeFilter: ['data-theme'],
})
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
      uColorLines: {
        type: '3fv',
        value: colorLines,
      },
    }"
  />
</template>

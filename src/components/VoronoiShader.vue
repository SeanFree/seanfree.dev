<script setup lang="ts">
import { ref } from 'vue'
import { useMutationObserver } from '@vueuse/core'
import ShaderPanel from './ShaderPanel.vue'
import voronoi from '@/shaders/voronoi.frag'
import vert from '@/shaders/main.vert'
import { readThemeColor } from '@/animation/utils.ts'

const colorLines = ref<[number, number, number]>()

const updateColor = () => {
  colorLines.value = readThemeColor('--color-secondary-strong')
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
      uColorCell: {
        type: '3fv',
        value: [1, 1, 1],
      },
      uColorLines: {
        type: '3fv',
        value: colorLines,
      },
    }"
  />
</template>

<script setup lang="ts">
import { useMutationObserver } from '@vueuse/core'
import { ref } from 'vue'

import { readThemeColor } from '@/animation/utils.ts'
import vert from '@/shaders/main.vert'
import voronoi from '@/shaders/voronoi.frag'

import ShaderPanel from './ShaderPanel.vue'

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
    :vert-source="vert"
  />
</template>

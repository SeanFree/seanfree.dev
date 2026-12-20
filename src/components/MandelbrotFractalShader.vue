<script setup lang="ts">
import { ref } from 'vue'
import { useMutationObserver } from '@vueuse/core'
import mandelbrot from '@/shaders/mandelbrot.frag'
import vert from '@/shaders/main.vert'
import ShaderPanel from './ShaderPanel.vue'
import { readThemeColor } from '@/animation/utils.ts'

const colorPrimary = ref<[number, number, number]>()
const colorSecondary = ref<[number, number, number]>()

const updateColors = () => {
  colorPrimary.value = readThemeColor('--color-primary-soft')
  colorSecondary.value = readThemeColor('--color-secondary-soft')
}

updateColors()

useMutationObserver(document.documentElement, updateColors, {
  attributeFilter: ['data-theme'],
})
</script>

<template>
  <ShaderPanel
    :vert-source="vert"
    :frag-source="mandelbrot"
    :uniforms="{
      uColorPrimary: {
        type: '3fv',
        value: colorPrimary!,
      },
      uColorSecondary: {
        type: '3fv',
        value: colorSecondary!,
      },
    }"
    :animate="false"
  />
</template>

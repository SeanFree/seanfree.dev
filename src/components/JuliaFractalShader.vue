<script setup lang="ts">
import { useMutationObserver } from '@vueuse/core'
import { ref } from 'vue'

import { readThemeColor } from '@/animation/utils.ts'
import julia from '@/shaders/julia.frag'
import vert from '@/shaders/main.vert'

import ShaderPanel from './ShaderPanel.vue'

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
    :frag-source="julia"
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

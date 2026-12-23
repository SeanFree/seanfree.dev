<script setup lang="ts">
import { ref } from 'vue'

import { readThemeColor } from '@/animation/utils.ts'
import { useTheme } from '@/composables/useTheme.ts'
import julia from '@/shaders/julia.frag'
import vert from '@/shaders/main.vert'

import ShaderPanel from './ShaderPanel.vue'

const { onThemeChange } = useTheme()

const colorPrimary = ref<[number, number, number]>()
const colorSecondary = ref<[number, number, number]>()

const updateColors = () => {
  colorPrimary.value = readThemeColor('--color-primary-soft')
  colorSecondary.value = readThemeColor('--color-secondary-soft')
}

updateColors()

onThemeChange(() => updateColors())
</script>

<template>
  <ShaderPanel
    :animate="false"
    :frag-source="julia"
    title="JULIA"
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
    :vert-source="vert"
  />
</template>

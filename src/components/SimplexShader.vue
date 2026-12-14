<script setup lang="ts">
import { ref } from 'vue'
import { useMutationObserver } from '@vueuse/core'
import convert from 'color-convert'
import simplex from '@/shaders/simplex.frag'
import vert from '@/shaders/main.vert'
import ShaderPanel from './ShaderPanel.vue'
import type { ShaderProgramUniformType } from '@/types/shaders.ts'

type Uniform3fv = ShaderProgramUniformType['3fv']

const readThemeColor = (name: string): Uniform3fv => {
  const value = getComputedStyle(document.documentElement).getPropertyValue(
    name,
  )
  const [l, c, h] = value.match(/-?[\d.]+/g)!.map(Number) as [
    number,
    number,
    number,
  ]
  const lightness = value.includes('%') ? l : l * 100
  // @ts-expect-error: oklch exists but isn't defined in color-convert types
  const rgb = convert.oklch.rgb.raw([lightness, c * 100, h])

  return rgb.map((v: number) => v / 255) as Uniform3fv
}

const colorPrimary = ref<Uniform3fv>()
const colorSecondary = ref<Uniform3fv>()

const updateColors = () => {
  colorPrimary.value = readThemeColor('--theme-color-primary-soft')
  colorSecondary.value = readThemeColor('--theme-color-secondary-soft')
}

updateColors()

useMutationObserver(document.documentElement, updateColors, {
  attributeFilter: ['data-theme'],
})
</script>

<template>
  <ShaderPanel
    :vert-source="vert"
    :frag-source="simplex"
    :uniforms="{
      uColorPrimary: {
        type: '3fv',
        value: [...colorPrimary!],
      },
      uColorSecondary: {
        type: '3fv',
        value: [...colorSecondary!],
      },
    }"
  />
</template>

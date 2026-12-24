<script setup lang="ts">
import { rand } from '@/animation/utils.ts'
import { useThemeColors } from '@/composables/useThemeColors.ts'
import vert from '@/shaders/main.vert'
import simplex from '@/shaders/simplex.frag'

import ShaderPanel from './ShaderPanel.vue'

const noiseSeed: [number, number] = [rand(50), rand(50)]

const colors = useThemeColors()
</script>

<template>
  <ShaderPanel
    :frag-source="simplex"
    title="SIMPLEX"
    :uniforms="{
      uColorPrimary: {
        type: '3fv',
        value: colors.primary.base,
      },
      uColorSecondary: {
        type: '3fv',
        value: colors.secondary.base,
      },
      uSeed: {
        type: '2fv',
        value: noiseSeed,
      },
    }"
    :vert-source="vert"
  />
</template>

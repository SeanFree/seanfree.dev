<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

import { ShaderProgram } from '@/animation/ShaderProgram'
import { rand } from '@/animation/utils'
import { useTheme } from '@/composables/useTheme'
import { useThemeColors } from '@/composables/useThemeColors'
import vert from '@/shaders/main.vert'
import topography from '@/shaders/topography.frag'

const canvas = useTemplateRef('canvas')
const resizeObserver = ref<ResizeObserver>()
const colors = useThemeColors()
const { onThemeChange } = useTheme()

const noiseSeed: [number, number] = [rand(50), rand(50)]

let program: ShaderProgram | undefined

onThemeChange(() => {
  program?.setUniform('uColorBase', colors.value.ground)
  program?.setUniform('uColorIndex', colors.value.primary.softest)
  program?.setUniform('uColorLine', colors.value.neutral.softest)

  program?.render()
})

onMounted(() => {
  if (!canvas.value) return

  program = new ShaderProgram({
    animate: false,
    canvas: canvas.value,
    fragSource: topography,
    height: canvas.value.height,
    uniforms: {
      uColorBase: {
        type: '3fv',
        value: colors.value.ground,
      },
      uColorIndex: {
        type: '3fv',
        value: colors.value.primary.softest,
      },
      uColorLine: {
        type: '3fv',
        value: colors.value.neutral.softest,
      },
      uSeed: {
        type: '2fv',
        value: noiseSeed,
      },
    },
    vertSource: vert,
    width: canvas.value.width,
  })

  resizeObserver.value = new ResizeObserver(([entry]) => {
    const { blockSize, inlineSize } = entry!.contentBoxSize[0]!

    program?.resize(Math.ceil(inlineSize), Math.ceil(blockSize))
  })

  resizeObserver.value.observe(canvas.value)
})

onBeforeUnmount(() => {
  program?.destroy()
})
</script>

<template>
  <canvas v-once ref="canvas" class="fixed inset-0 z-0 size-full"></canvas>
</template>

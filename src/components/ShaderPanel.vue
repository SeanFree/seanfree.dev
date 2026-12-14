<script setup lang="ts">
import { ShaderProgram } from '@/animation/ShaderProgram'
import { onMounted, ref, useTemplateRef } from 'vue'

import type { ShaderProgramUniforms } from '@/types'

const {
  fragSource,
  vertSource,
  uniforms = {},
} = defineProps<{
  fragSource: string
  vertSource: string
  uniforms?: ShaderProgramUniforms
}>()

const wrapper = useTemplateRef('wrapper')
const canvas = useTemplateRef('canvas')
const resizeObserver = ref<ResizeObserver>()

onMounted(() => {
  const program = new ShaderProgram({
    canvas: canvas.value!,
    width: canvas.value!.width,
    height: canvas.value!.height,
    fragSource,
    vertSource,
    uniforms,
  })

  resizeObserver.value = new ResizeObserver(([entry]) => {
    const { inlineSize, blockSize } = entry!.contentBoxSize[0]!

    program.resize(Math.round(inlineSize), Math.round(blockSize))
  })

  resizeObserver.value.observe(wrapper.value!)
})
</script>

<template>
  <div ref="wrapper" class="relative min-h-0 min-w-0 overflow-hidden">
    <canvas v-once ref="canvas" class="absolute inset-0 block size-full" />
  </div>
</template>

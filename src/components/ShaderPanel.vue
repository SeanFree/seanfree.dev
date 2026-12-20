<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core'
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  useTemplateRef,
  watch,
} from 'vue'

import type { ShaderProgramUniforms } from '@/types'

import { ShaderProgram } from '@/animation/ShaderProgram'

const {
  fragSource,
  vertSource,
  uniforms = {},
  animate = true,
} = defineProps<{
  fragSource: string
  vertSource: string
  uniforms?: ShaderProgramUniforms
  animate?: boolean
}>()

const wrapper = useTemplateRef('wrapper')
const canvas = useTemplateRef('canvas')
const resizeObserver = ref<ResizeObserver>()
const prefersReducedMotion = usePreferredReducedMotion()
const shouldAnimate = computed(
  () => animate && prefersReducedMotion.value !== 'reduce',
)

let program: ShaderProgram | undefined

watch(
  () => uniforms,
  (next) => {
    for (const name in next) program?.setUniform(name, next[name]!.value)

    if (!shouldAnimate.value) program?.render()
  },
)

onMounted(() => {
  program = new ShaderProgram({
    canvas: canvas.value!,
    width: canvas.value!.width,
    height: canvas.value!.height,
    fragSource,
    vertSource,
    uniforms,
    animate: shouldAnimate.value,
  })

  resizeObserver.value = new ResizeObserver(([entry]) => {
    const { inlineSize, blockSize } = entry!.contentBoxSize[0]!

    program?.resize(Math.round(inlineSize), Math.round(blockSize))
  })

  resizeObserver.value.observe(wrapper.value!)
})

onBeforeUnmount(() => {
  program?.destroy()
})
</script>

<template>
  <div ref="wrapper" class="relative min-h-0 min-w-0 overflow-hidden">
    <canvas v-once ref="canvas" class="absolute inset-0 block size-full" />
  </div>
</template>

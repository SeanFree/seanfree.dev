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
  animate = true,
  fragSource,
  uniforms = {},
  vertSource,
} = defineProps<{
  animate?: boolean
  fragSource: string
  uniforms?: ShaderProgramUniforms
  vertSource: string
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
    animate: shouldAnimate.value,
    canvas: canvas.value!,
    fragSource,
    height: canvas.value!.height,
    uniforms,
    vertSource,
    width: canvas.value!.width,
  })

  resizeObserver.value = new ResizeObserver(([entry]) => {
    const { blockSize, inlineSize } = entry!.contentBoxSize[0]!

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

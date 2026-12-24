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

import DemoFigure from './app/DemoFigure.vue'

const {
  animate = true,
  fragSource,
  icon = true,
  imageSrc,
  tag = 'WebGL',
  uniforms = {},
  vertSource,
} = defineProps<{
  animate?: boolean
  fragSource: string
  icon?: boolean
  imageSrc?: string
  tag?: string
  title: string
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

const loadImage = async (src: string) => {
  const image = new Image()
  image.crossOrigin = 'anonymous'
  image.src = src

  await image.decode()

  return image
}

watch(
  () => uniforms,
  (next) => {
    for (const name in next) program?.setUniform(name, next[name]!.value)

    if (!shouldAnimate.value) program?.render()
  },
)

onMounted(async () => {
  const image = imageSrc ? await loadImage(imageSrc) : undefined

  if (!canvas.value || !wrapper.value) return

  program = new ShaderProgram({
    animate: shouldAnimate.value,
    canvas: canvas.value,
    fragSource,
    height: canvas.value.height,
    image,
    uniforms,
    vertSource,
    width: canvas.value.width,
  })

  resizeObserver.value = new ResizeObserver(([entry]) => {
    const { blockSize, inlineSize } = entry!.contentBoxSize[0]!

    program?.resize(Math.ceil(inlineSize), Math.ceil(blockSize))
  })

  resizeObserver.value.observe(wrapper.value)
})

onBeforeUnmount(() => {
  program?.destroy()
})
</script>

<template>
  <DemoFigure :graph-paper="false" :icon :tag :title>
    <div ref="wrapper" class="relative min-h-0 min-w-0 flex-1 overflow-hidden">
      <canvas v-once ref="canvas" class="absolute inset-0 block size-full" />
    </div>
  </DemoFigure>
</template>

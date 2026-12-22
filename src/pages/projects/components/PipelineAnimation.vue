<script setup lang="ts">
import { useWebWorker } from '@vueuse/core'
import Color from 'colorjs.io'
import { onMounted, onUnmounted, useTemplateRef } from 'vue'

import type { PipelineMessage } from '@/animation/Pipeline.worker'

import PipelineWorker from '@/animation/Pipeline.worker?worker'
import DemoFigure from '@/components/app/DemoFigure.vue'

const canvas = useTemplateRef('canvas')
const worker = useWebWorker(new PipelineWorker())

const post = (message: PipelineMessage, options?: StructuredSerializeOptions) =>
  worker.post(message, options)

const getHue = (): number => {
  const style = getComputedStyle(document.body)
  const primary = style.getPropertyValue('--color-primary')

  return [...new Color(primary).hsl.values()][0]!
}

const onThemeChange = () => {
  post({
    payload: { baseHue: getHue() },
    type: 'hue',
  })
}

const reset = () => {
  post({ type: 'reset' })
}

onMounted(() => {
  const offscreenCanvas = canvas.value!.transferControlToOffscreen()!

  post(
    {
      payload: {
        baseHue: getHue(),
        canvas: offscreenCanvas,
        size: [canvas.value!.clientWidth, canvas.value!.clientHeight],
      },
      type: 'create',
    },
    {
      transfer: [offscreenCanvas],
    },
  )

  document.body.addEventListener('theme-change', onThemeChange)
})

onUnmounted(() => {
  document.body.removeEventListener('theme-change', onThemeChange)
})
</script>

<template>
  <DemoFigure :graph-paper="false" tag="canvas" title="PIPELINE">
    <button
      aria-label="Restart animation"
      class="cursor-pointer focus-ring focus-visible:-outline-offset-4"
      type="button"
      @click="reset"
    >
      <canvas v-once ref="canvas" class="size-60 cursor-pointer" />
    </button>
  </DemoFigure>
</template>

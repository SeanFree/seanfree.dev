<script setup lang="ts">
import { usePreferredReducedMotion, useWebWorker } from '@vueuse/core'
import { onMounted, useTemplateRef } from 'vue'

import type { AnomalyMessage } from '@/animation/Anomaly.worker'

import AnomalyWorker from '@/animation/Anomaly.worker?worker'
import DemoFigure from '@/components/app/DemoFigure.vue'
import { useTheme } from '@/composables/useTheme'

const canvas = useTemplateRef('canvas')
const worker = useWebWorker(new AnomalyWorker())
const prefersReducedMotion = usePreferredReducedMotion()
const { onThemeChange } = useTheme()

const post = (message: AnomalyMessage, options?: StructuredSerializeOptions) =>
  worker.post(message, options)

const { isDark } = useTheme()

const black: [number, number, number] = [0, 0, 0] as const
const white: [number, number, number] = [255, 255, 255] as const

const getColors = () => ({
  clearColor: isDark.value ? black : white,
  strokeColor: isDark.value ? white : black,
})

const reset = () => {
  post({
    payload: getColors(),
    type: 'color',
  })
}

onThemeChange(reset)

onMounted(() => {
  const offscreenCanvas = canvas.value!.transferControlToOffscreen()!

  post(
    {
      payload: {
        ...getColors(),
        canvas: offscreenCanvas,
        reducedMotion: prefersReducedMotion.value === 'reduce',
        size: [canvas.value!.clientWidth, canvas.value!.clientHeight],
      },
      type: 'create',
    },
    {
      transfer: [offscreenCanvas],
    },
  )
})
</script>

<template>
  <DemoFigure :graph-paper="false" tag="canvas" title="ANOMALY">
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

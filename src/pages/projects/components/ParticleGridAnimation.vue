<script setup lang="ts">
import { usePreferredReducedMotion, useWebWorker } from '@vueuse/core'
import Color from 'colorjs.io'
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

import type { ParticleGridMessage } from '@/animation/ParticleGrid.worker'

import ParticleGridWorker from '@/animation/ParticleGrid.worker?worker'
import DemoFigure from '@/components/app/DemoFigure.vue'

const canvas = useTemplateRef('canvas')
const worker = useWebWorker(new ParticleGridWorker())
const prefersReducedMotion = usePreferredReducedMotion()

const post = (
  message: ParticleGridMessage,
  options?: StructuredSerializeOptions,
) => worker.post(message, options)

const getColor = () => {
  const style = getComputedStyle(document.body)

  return new Color(style.getPropertyValue('--color-primary'))
    .to('srgb')
    .toGamut()
    .coords.map((c) => Math.round(c! * 255)) as [number, number, number]
}

const onThemeChange = () => {
  post({
    payload: { color: getColor() },
    type: 'color',
  })
}

const toCanvasCoords = ({ clientX, clientY }: MouseEvent | Touch) => {
  const { left, top } = canvas.value!.getBoundingClientRect()

  return { x: clientX - left, y: clientY - top }
}

const onMouseEnter = (e: MouseEvent) => {
  post({
    payload: toCanvasCoords(e),
    type: 'mouseenter',
  })
}

const onTouchStart = ({ touches }: TouchEvent) => {
  post({
    payload: toCanvasCoords(touches[0]!),
    type: 'mouseenter',
  })
}

const onMouseMove = (e: MouseEvent) => {
  post({
    payload: toCanvasCoords(e),
    type: 'mousemove',
  })
}

const onTouchMove = ({ touches }: TouchEvent) => {
  post({
    payload: toCanvasCoords(touches[0]!),
    type: 'mouseenter',
  })
}

const onMouseLeave = () => {
  post({ type: 'mouseleave' })
}

onMounted(() => {
  const offscreenCanvas = canvas.value!.transferControlToOffscreen()
  const reducedMotion = prefersReducedMotion.value === 'reduce'

  post(
    {
      payload: {
        canvas: offscreenCanvas,
        color: getColor(),
        reducedMotion,
        size: [canvas.value!.clientWidth, canvas.value!.clientHeight],
      },
      type: 'create',
    },
    {
      transfer: [offscreenCanvas],
    },
  )

  document.body.addEventListener('theme-change', onThemeChange)

  if (reducedMotion) return

  post({ type: 'start' })

  canvas.value!.addEventListener('mouseenter', onMouseEnter)
  canvas.value!.addEventListener('touchstart', onTouchStart)
  canvas.value!.addEventListener('mousemove', onMouseMove)
  canvas.value!.addEventListener('touchmove', onTouchMove)
  canvas.value!.addEventListener('mouseleave', onMouseLeave)
  canvas.value!.addEventListener('touchend', onMouseLeave)
})

onBeforeUnmount(() => {
  post({ type: 'pause' })

  document.body.removeEventListener('theme-change', onThemeChange)
  canvas.value!.removeEventListener('mouseenter', onMouseEnter)
  canvas.value!.removeEventListener('touchstart', onTouchStart)
  canvas.value!.removeEventListener('mousemove', onMouseMove)
  canvas.value!.removeEventListener('touchmove', onTouchMove)
  canvas.value!.removeEventListener('mouseleave', onMouseLeave)
  canvas.value!.removeEventListener('touchend', onMouseLeave)
})
</script>

<template>
  <DemoFigure :graph-paper="false" tag="canvas" title="DISPLACE">
    <canvas v-once ref="canvas" class="size-60" />
  </DemoFigure>
</template>

<script setup lang="ts">
import { useWebWorker } from '@vueuse/core'
import Color from 'colorjs.io'
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

import ParticleGridWorker from '@/animation/ParticleGrid.worker?worker'
import DemoFigure from '@/components/app/DemoFigure.vue'

const canvas = useTemplateRef('canvas')
const worker = useWebWorker(new ParticleGridWorker())

const getColor = () => {
  const style = getComputedStyle(document.body)

  return new Color(style.getPropertyValue('--color-primary'))
    .to('srgb')
    .toGamut()
    .coords.map((c) => Math.round(c! * 255))
}

const onThemeChange = () => {
  worker.post({
    color: getColor(),
    type: 'color',
  })
}

const toCanvasCoords = ({ clientX, clientY }: MouseEvent | Touch) => {
  const { left, top } = canvas.value!.getBoundingClientRect()

  return [clientX - left, clientY - top]
}

const onMouseEnter = (e: MouseEvent) => {
  const [x, y] = toCanvasCoords(e)

  worker.post({
    type: 'mouseenter',
    x,
    y,
  })
}

const onTouchStart = ({ touches }: TouchEvent) => {
  const [x, y] = toCanvasCoords(touches[0]!)

  worker.post({
    type: 'mouseenter',
    x,
    y,
  })
}

const onMouseMove = (e: MouseEvent) => {
  const [x, y] = toCanvasCoords(e)

  worker.post({
    type: 'mousemove',
    x,
    y,
  })
}

const onTouchMove = ({ touches }: TouchEvent) => {
  const [x, y] = toCanvasCoords(touches[0]!)

  worker.post({
    type: 'mouseenter',
    x,
    y,
  })
}

const onMouseLeave = () => {
  worker.post({ type: 'mouseleave' })
}

onMounted(() => {
  const offscreenCanvas = canvas.value!.transferControlToOffscreen()

  worker.post(
    {
      canvas: offscreenCanvas,
      color: getColor(),
      size: [canvas.value!.clientWidth, canvas.value!.clientHeight],
      type: 'start',
    },
    {
      transfer: [offscreenCanvas],
    },
  )

  document.body.addEventListener('theme-change', onThemeChange)
  canvas.value!.addEventListener('mouseenter', onMouseEnter)
  canvas.value!.addEventListener('touchstart', onTouchStart)
  canvas.value!.addEventListener('mousemove', onMouseMove)
  canvas.value!.addEventListener('touchmove', onTouchMove)
  canvas.value!.addEventListener('mouseleave', onMouseLeave)
  canvas.value!.addEventListener('touchend', onMouseLeave)
})

onBeforeUnmount(() => {
  worker.post({ type: 'stop' })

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
    <canvas v-once ref="canvas" class="size-56" />
  </DemoFigure>
</template>

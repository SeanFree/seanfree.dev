<script setup lang="ts">
import { useWebWorker } from '@vueuse/core'
import Color from 'colorjs.io'
import { onMounted, onUnmounted, ref, useTemplateRef } from 'vue'

import type { ParticlesMessage } from '@/animation/Particles.worker'

import ParticlesWorker from '@/animation/Particles.worker?worker'

const particleCount = 750
const startDelay = 500

const canvas = useTemplateRef('canvas')
const resizeObserver = ref<ResizeObserver>()
const worker = useWebWorker(new ParticlesWorker())

const post = (
  message: ParticlesMessage,
  options?: StructuredSerializeOptions,
) => worker.post(message, options)

const getColors = () => {
  const style = getComputedStyle(document.body)
  const primary = style.getPropertyValue('--color-primary')
  const secondary = style.getPropertyValue('--color-secondary')

  const toHsl = (value: string) =>
    [...new Color(value).hsl.values()].map((c) => c ?? 0) as [
      number,
      number,
      number,
    ]

  return {
    primary: toHsl(primary),
    secondary: toHsl(secondary),
  }
}

const onThemeChange = () => {
  post({
    payload: getColors(),
    type: 'color',
  })
}

const onResize = () => {
  post({
    payload: { height: innerHeight, width: innerWidth },
    type: 'resize',
  })
}

const onRouteChange = () => {
  post({
    payload: { direction: 'up' },
    type: 'shift',
  })
}

const onMouseEnter = ({ clientX, clientY }: MouseEvent) => {
  post({
    payload: { x: clientX, y: clientY },
    type: 'mouseenter',
  })
}

const onTouchStart = ({ touches }: TouchEvent) => {
  const { clientX, clientY } = touches[0]!

  post({
    payload: { x: clientX, y: clientY },
    type: 'mouseenter',
  })
}

const onMouseMove = ({ clientX, clientY }: MouseEvent) => {
  post({
    payload: { x: clientX, y: clientY },
    type: 'mousemove',
  })
}

const onTouchMove = ({ touches }: TouchEvent) => {
  const { clientX, clientY } = touches[0]!

  post({
    payload: { x: clientX, y: clientY },
    type: 'mouseenter',
  })
}

const onMouseLeave = () => {
  post({ type: 'mouseleave' })
}

onMounted(() => {
  const offscreenCanvas = canvas.value!.transferControlToOffscreen()!

  post(
    {
      payload: {
        canvas: offscreenCanvas,
        colors: getColors(),
        count: particleCount,
        size: [innerWidth, innerHeight],
      },
      type: 'create',
    },
    {
      transfer: [offscreenCanvas],
    },
  )

  setTimeout(() => post({ type: 'start' }), startDelay)

  resizeObserver.value = new ResizeObserver(onResize)
  resizeObserver.value.observe(canvas.value!)

  document.body.addEventListener('theme-change', onThemeChange)
  document.body.addEventListener('route-change', onRouteChange)
  document.body.addEventListener('mouseenter', onMouseEnter)
  document.body.addEventListener('touchstart', onTouchStart)
  document.body.addEventListener('mousemove', onMouseMove)
  document.body.addEventListener('touchmove', onTouchMove)
  document.body.addEventListener('mouseleave', onMouseLeave)
  document.body.addEventListener('touchend', onMouseLeave)
})

onUnmounted(() => {
  post({ type: 'pause' })

  document.body.removeEventListener('theme-change', onThemeChange)
  document.body.removeEventListener('route-change', onRouteChange)
  document.body.removeEventListener('mouseenter', onMouseEnter)
  document.body.removeEventListener('touchstart', onTouchStart)
  document.body.removeEventListener('mousemove', onMouseMove)
  document.body.removeEventListener('touchmove', onTouchMove)
  document.body.removeEventListener('mouseleave', onMouseLeave)
  document.body.removeEventListener('touchend', onMouseLeave)
})
</script>

<template>
  <canvas v-once ref="canvas" class="fixed top-0 left-0 size-full" />
</template>

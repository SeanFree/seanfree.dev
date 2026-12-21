<script setup lang="ts">
import { useWebWorker } from '@vueuse/core'
import Color from 'colorjs.io'
import { onMounted, onUnmounted, ref, useTemplateRef } from 'vue'

import ParticlesWorker from '@/animation/Particles.worker?worker'

const particleCount = 750

const canvas = useTemplateRef('canvas')
const resizeObserver = ref<ResizeObserver>()
const worker = useWebWorker(new ParticlesWorker())

const getColors = () => {
  const style = getComputedStyle(document.body)
  const primary = style.getPropertyValue('--color-primary')
  const secondary = style.getPropertyValue('--color-secondary')

  return {
    primary: [...new Color(primary).hsl.values()],
    secondary: [...new Color(secondary).hsl.values()],
  }
}

const onThemeChange = () => {
  worker.post({
    type: 'color',
    ...getColors(),
  })
}

const onResize = () => {
  worker.post({
    height: innerHeight,
    type: 'resize',
    width: innerWidth,
  })
}

const onRouteChange = () => {
  worker.post({
    direction: 'up',
    type: 'shift',
  })
}

const onMouseEnter = ({ clientX, clientY }: MouseEvent) => {
  worker.post({
    type: 'mouseenter',
    x: clientX,
    y: clientY,
  })
}

const onTouchStart = ({ touches }: TouchEvent) => {
  const { clientX, clientY } = touches[0]!

  worker.post({
    type: 'mouseenter',
    x: clientX,
    y: clientY,
  })
}

const onMouseMove = ({ clientX, clientY }: MouseEvent) => {
  worker.post({
    type: 'mousemove',
    x: clientX,
    y: clientY,
  })
}

const onTouchMove = ({ touches }: TouchEvent) => {
  const { clientX, clientY } = touches[0]!

  worker.post({
    type: 'mouseenter',
    x: clientX,
    y: clientY,
  })
}

const onMouseLeave = () => {
  worker.post({ type: 'mouseleave' })
}

onMounted(() => {
  const offscreenCanvas = canvas.value!.transferControlToOffscreen()!

  worker.post(
    {
      canvas: offscreenCanvas,
      colors: getColors(),
      count: particleCount,
      delay: 500,
      size: [innerWidth, innerHeight],
      type: 'start',
    },
    {
      transfer: [offscreenCanvas],
    },
  )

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
  worker.post({ type: 'stop' })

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

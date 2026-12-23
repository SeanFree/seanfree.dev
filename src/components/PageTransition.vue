<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core'
import { nextTick, onBeforeUnmount, ref, useTemplateRef } from 'vue'
import {
  isNavigationFailure,
  NavigationFailureType,
  START_LOCATION,
  useRouter,
} from 'vue-router'

import { useDissolve } from '@/composables/useDissolve'

import Icon from './ui/Icon/Icon.vue'

const coverDuration = 200
const clearDuration = 200
const classifiedHold = 450

const router = useRouter()
const prefersReducedMotion = usePreferredReducedMotion()
const container = useTemplateRef('container')
const canvas = useTemplateRef('canvas')
const isClassified = ref(false)

const { canvasStyle, clear, cover, isSupported, tween } = useDissolve(
  canvas,
  container,
)

let covering: Promise<void> | undefined

const reveal = async () => {
  if (!covering) return

  covering = undefined
  await nextTick()
  isClassified.value = false
  clear(clearDuration)
}

const removeGuards = [
  router.beforeEach((to, from) => {
    if (
      !isSupported.value ||
      prefersReducedMotion.value === 'reduce' ||
      from === START_LOCATION ||
      to.matched[0] === from.matched[0]
    )
      return

    covering = cover(
      to.name === 'case-file' ? '--color-danger' : '--color-primary-strong',
      coverDuration,
    )
  }),
  router.beforeResolve(async (to) => {
    if (!covering) return

    await covering

    if (to.name !== 'case-file') return

    isClassified.value = true
    await tween(classifiedHold)
  }),
  router.afterEach((_to, _from, failure) => {
    if (isNavigationFailure(failure, NavigationFailureType.cancelled)) return

    reveal()
  }),
  router.onError(reveal),
]

onBeforeUnmount(() => {
  for (const remove of removeGuards) remove()
})
</script>

<template>
  <div
    ref="container"
    aria-hidden="true"
    class="pointer-events-none relative z-20 container min-h-0 overflow-hidden"
  >
    <canvas
      ref="canvas"
      class="absolute top-0 left-0 max-w-none [image-rendering:pixelated]"
      :style="canvasStyle"
    />
    <div
      v-if="isClassified"
      class="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center p-4
        hazard-tape-danger"
    >
      <span
        class="flex items-center gap-2 bg-ground px-3 py-2 font-display text-lg
          text-danger md:gap-4 md:text-5xl"
      >
        <Icon class="size-6 md:size-12" name="warning" />
        CLASSIFIED
        <Icon class="size-6 md:size-12" name="warning" />
      </span>
    </div>
  </div>
</template>

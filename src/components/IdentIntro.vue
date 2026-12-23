<script setup lang="ts">
import { promiseTimeout, useEventListener } from '@vueuse/core'
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'

import { useDissolve } from '@/composables/useDissolve'

import ConsoleLabel from './app/ConsoleLabel.vue'
import Icon from './ui/Icon/Icon.vue'

const emit = defineEmits<{
  done: []
}>()

const maxWait = 4000

const router = useRouter()
const container = useTemplateRef('container')
const canvas = useTemplateRef('canvas')
const stage = ref<'logo' | 'scan' | 'confirmed' | 'reveal'>('logo')

const { canvasStyle, clear, cover, isSupported, tween } = useDissolve(
  canvas,
  container,
  1,
)

let isUnmounted = false

const loadFont = (family: string) => document.fonts.load(`1em "${family}"`)

const play = async () => {
  const timeout = promiseTimeout(maxWait)
  const barcodeLoaded = Promise.race([
    Promise.allSettled([loadFont('Libre Barcode 128 Text')]),
    timeout,
  ])
  const appLoaded = Promise.race([
    Promise.allSettled([
      router.isReady(),
      loadFont('BBH Bartle'),
      loadFont('Space Grotesk Variable'),
      loadFont('Victor Mono Variable'),
    ]),
    timeout,
  ])

  await clear(400, false)
  await barcodeLoaded
  if (isUnmounted) return

  stage.value = 'scan'
  await tween(650)
  await appLoaded
  if (isUnmounted) return

  stage.value = 'confirmed'
  await tween(200)

  await cover('--color-primary-strong', 300)

  stage.value = 'reveal'
  await clear(400)

  emit('done')
}

useEventListener(window, ['click', 'keydown'], () => emit('done'))

onMounted(() => {
  if (isSupported.value) play()
  else emit('done')
})

onBeforeUnmount(() => {
  isUnmounted = true
})
</script>

<template>
  <div
    ref="container"
    aria-hidden="true"
    class="fixed inset-0 z-50 overflow-hidden"
  >
    <div
      v-if="stage !== 'reveal'"
      class="flex size-full flex-col items-center justify-center gap-6
        bg-ground"
    >
      <Icon class="size-32 fill-primary-strong md:size-40" name="seanfree" />

      <div class="relative" :class="{ invisible: stage === 'logo' }">
        <p
          class="mb-0 font-wildcard text-7xl md:text-8xl"
          :class="[
            stage === 'confirmed' ? 'text-primary-strong' : 'text-contrast',
            { 'barcode-print': stage !== 'logo' },
          ]"
        >
          SXF-{{ new Date().getFullYear() }}
        </p>
        <div v-if="stage === 'scan'" class="laser absolute -inset-y-2 w-full">
          <div
            class="h-full w-0.5 bg-secondary-strong
              shadow-[0_0_8px_var(--color-secondary-strong)]"
          />
        </div>
      </div>

      <ConsoleLabel as="p" class="mb-0 text-sm md:text-base">
        {{ stage === 'confirmed' ? 'IDENT CONFIRMED' : 'SCANNING IDENT' }}
      </ConsoleLabel>
    </div>

    <canvas
      ref="canvas"
      class="absolute top-0 left-0 max-w-none [image-rendering:pixelated]"
      :style="canvasStyle"
    />
  </div>
</template>

<style scoped>
.barcode-print {
  animation: barcode-print 200ms steps(8);
}

.laser {
  animation: laser-sweep 450ms 200ms linear infinite alternate both;
}

@keyframes barcode-print {
  from {
    clip-path: inset(0 100% 0 0);
  }
}

@keyframes laser-sweep {
  to {
    translate: 100%;
  }
}
</style>

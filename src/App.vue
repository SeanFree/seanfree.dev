<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core'
import { TooltipProvider } from 'reka-ui'
import { useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'

import AppBackground from './components/AppBackground.vue'
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import IdentIntro from './components/IdentIntro.vue'
import PageTransition from './components/PageTransition.vue'
import { useSessionAcknowledge } from './composables/useSessionAcknowledge'

const route = useRoute()
const main = useTemplateRef('main')
const prefersReducedMotion = usePreferredReducedMotion()
const { hasAcknowledged: hasSeenIntro, setAcknowledged: setIntroSeen } =
  useSessionAcknowledge('seanfree.dev:intro-seen')

watch(
  () => route.path,
  () => main.value?.scrollTo({ top: 0 }),
  { flush: 'post' },
)
</script>

<template>
  <AppBackground />

  <TooltipProvider :delay-duration="100" ignore-non-keyboard-focus>
    <IdentIntro
      v-if="!hasSeenIntro && prefersReducedMotion !== 'reduce'"
      @done="setIntroSeen(true)"
    />

    <div
      class="relative z-10 mx-auto grid h-dvh w-full max-w-360 grid-cols-1
        grid-rows-[auto_1fr_auto] border-neutral-soft min-[91rem]:border-x-2"
    >
      <AppHeader />

      <main
        ref="main"
        class="relative col-start-1 row-start-2 container flex min-h-0 scroll-y
          flex-col overflow-x-hidden bg-ground px-4"
      >
        <RouterView />
      </main>

      <PageTransition class="col-start-1 row-start-2" />

      <AppFooter />
    </div>
  </TooltipProvider>
</template>

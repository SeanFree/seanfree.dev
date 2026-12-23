<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core'
import { useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'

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
  <IdentIntro
    v-if="!hasSeenIntro && prefersReducedMotion !== 'reduce'"
    @done="setIntroSeen(true)"
  />

  <div
    class="relative z-10 grid h-dvh w-screen grid-cols-1
      grid-rows-[auto_1fr_auto]"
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
</template>

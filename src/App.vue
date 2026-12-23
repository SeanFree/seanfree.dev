<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'

import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'

const route = useRoute()
const main = useTemplateRef('main')

watch(
  () => route.path,
  () => main.value?.scrollTo({ top: 0 }),
  { flush: 'post' },
)
</script>

<template>
  <div
    class="relative z-10 grid h-dvh w-screen grid-cols-1
      grid-rows-[auto_1fr_auto]"
  >
    <AppHeader />

    <main
      ref="main"
      class="relative container flex min-h-0 scroll-y flex-col overflow-x-hidden
        bg-ground px-4"
    >
      <RouterView v-slot="{ Component }">
        <component :is="Component" :key="route.name" />
      </RouterView>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'

const route = useRoute()
</script>

<template>
  <div
    class="relative z-10 grid h-dvh w-screen grid-cols-1
      grid-rows-[auto_1fr_auto]"
  >
    <AppHeader />

    <main
      class="relative container min-h-0 scroll-y overflow-x-hidden bg-ground
        px-4"
    >
      <RouterView v-slot="{ Component }">
        <component :is="Component" :key="route.name" />
      </RouterView>
    </main>

    <AppFooter />
  </div>
</template>

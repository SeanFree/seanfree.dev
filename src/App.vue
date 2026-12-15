<script setup lang="ts">
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'

const route = useRoute()
</script>

<template>
  <div
    class="grid h-dvh w-screen grid-cols-1
      grid-rows-[auto_minmax(80dvh,1fr)_auto]"
  >
    <AppHeader />

    <main class="container h-full scroll-y overflow-x-hidden relative px-4">
      <RouterView v-slot="{ Component }">
        <component :is="Component" :key="route.name" />
      </RouterView>
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.slide-up-fade-out-enter-active,
.slide-up-fade-out-leave-active {
  position: absolute;
  transition: all 300ms ease;
}

.slide-up-fade-out-enter-active {
  transition-delay: 100ms;
}

.slide-up-fade-out-enter-from {
  transform: translateY(18px);
}

.slide-up-fade-out-leave-to {
  transform: translateY(-18px);
}

.slide-up-fade-out-enter-from,
.slide-up-fade-out-leave-to {
  opacity: 0;
}
</style>

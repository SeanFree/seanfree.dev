<script setup lang="ts">
import FocusStates from '../components/FocusStates.vue'
import StateLayer from '../components/StateLayer.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl tracking-wider text-contrast">STATES</h3>
    <StateLayer class="mb-4 md:mb-8" />
    <FocusStates />
  </section>
</template>

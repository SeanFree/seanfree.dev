<script setup lang="ts">
import Animations from '../components/Animations.vue'
import LayerTokens from '../components/LayerTokens.vue'
import MotionTokens from '../components/MotionTokens.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl tracking-wider text-contrast">MOTION &amp; LAYERS</h3>
    <MotionTokens class="mb-4 md:mb-8" />
    <Animations class="mb-4 md:mb-8" />
    <LayerTokens />
  </section>
</template>

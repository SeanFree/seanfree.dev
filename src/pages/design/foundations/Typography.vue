<script setup lang="ts">
import FontFamilies from './FontFamilies.vue'
import UtilityClasses from './UtilityClasses.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl tracking-wider text-contrast">Typography</h3>
    <FontFamilies class="mb-4 md:mb-8" />
    <UtilityClasses />
  </section>
</template>

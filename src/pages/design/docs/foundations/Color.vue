<script setup lang="ts">
import PrimitiveColors from '../../components/PrimitiveColors.vue'
import SemanticColors from '../../components/SemanticColors.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-lg text-contrast tracking-wider">COLOR</h3>
    <p class="my-2 text-lg text-contrast">
      Vibrant, highly saturated primitives with muted neutrals. Semantic roles
      with builtin dark mode versions.
    </p>
    <SemanticColors class="mb-4" />
    <PrimitiveColors />
  </section>
</template>

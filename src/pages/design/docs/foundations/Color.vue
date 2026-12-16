<script setup lang="ts">
import { textColor } from '@/styles/color/utilities.css.ts'
import PrimitiveColors from '../../components/PrimitiveColors.vue'
import SemanticColors from '../../components/SemanticColors.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-lg tracking-wider" :class="textColor.contrast">COLOR</h3>
    <p class="my-2 text-lg" :class="textColor.contrast">
      Vibrant, highly saturated primitives with muted neutrals. Semantic roles
      with builtin dark mode versions.
    </p>
    <p class="my-2 text-lg">
      Primitives are written in OKLCH for maximum saturation.qr345 =\``
    </p>
    <SemanticColors class="mb-4" />
    <PrimitiveColors />
  </section>
</template>

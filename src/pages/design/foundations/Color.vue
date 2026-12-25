<script setup lang="ts">
import BorderColors from '../components/BorderColors.vue'
import FillColors from '../components/FillColors.vue'
import PrimitiveColors from '../components/PrimitiveColors.vue'
import SemanticColors from '../components/SemanticColors.vue'
import SurfaceColors from '../components/SurfaceColors.vue'
import TextColors from '../components/TextColors.vue'
import UtilityColors from '../components/UtilityColors.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl tracking-wider text-contrast">COLOR</h3>
    <p class="text-lg text-contrast">
      Vibrant, highly saturated primitives with muted neutrals. Semantic roles
      with builtin dark mode versions.
    </p>
    <p class="text-lg text-contrast">
      Colors use OKLCH for consistent lightness and saturation across all steps.
    </p>
    <SemanticColors class="mb-4" />
    <SurfaceColors class="mb-4" />
    <TextColors class="mb-4" />
    <BorderColors class="mb-4" />
    <FillColors class="mb-4" />
    <UtilityColors class="mb-4" />
    <PrimitiveColors />
  </section>
</template>

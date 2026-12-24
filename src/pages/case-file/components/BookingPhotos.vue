<script setup lang="ts">
import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import DitheredPhoto from '@/components/DitheredPhoto.vue'
import Card from '@/components/ui/Card/Card.vue'
</script>

<template>
  <Card :header-divider="false">
    <template #header>
      <h3 class="flex justify-between gap-2 font-mono">
        <ConsoleLabel as="span" variant="comment">BOOKING PHOTOS</ConsoleLabel>
        <span class="text-neutral-strong">[2023]</span>
      </h3>
    </template>
    <div class="flex flex-col gap-2 md:flex-row md:gap-4">
      <DitheredPhoto
        class="aspect-3/4 w-full"
        src="/images/baxter/baxter-box-1.webp"
        title="FRONT"
      />
      <DitheredPhoto
        class="aspect-3/4 w-full"
        src="/images/baxter/baxter-box-2.webp"
        title="PROFILE (UNCOOPERATIVE)"
      />
    </div>
  </Card>
</template>

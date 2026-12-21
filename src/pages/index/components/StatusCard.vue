<script setup lang="ts">
import ConsoleLabel from '@/components/app/ConsoleLabel.vue'

import ContactDialog from './ContactDialog.vue'
</script>

<template>
  <div class="flex flex-col gap-4 bg-primary-strong p-4 md:justify-between">
    <ConsoleLabel as="h2" class="*:text-ground" variant="comment">
      STATUS
    </ConsoleLabel>
    <p class="flex flex-col font-display text-4xl text-ground">
      <span>OPEN</span>
      <span>TO</span>
      <span>WORK</span>
    </p>
    <ContactDialog />
  </div>
</template>

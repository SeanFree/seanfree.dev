<script setup lang="ts">
import ConsoleLabel from '@/components/app/ConsoleLabel.vue'

import ContactDialog from './ContactDialog.vue'
</script>

<template>
  <div
    class="flex flex-col gap-2 bg-primary-strong p-2 md:justify-between md:p-4"
  >
    <ConsoleLabel as="h2" class="*:text-on-primary" variant="comment">
      STATUS
    </ConsoleLabel>
    <p class="flex flex-col heading-xl text-on-primary">
      <span>OPEN</span>
      <span>TO</span>
      <span>WORK</span>
    </p>
    <ContactDialog />
  </div>
</template>

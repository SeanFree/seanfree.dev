<script setup lang="ts">
import IconEmailUser from '~icons/carbon/email-user'
import Link from '@/components/ui/Link/Link.vue'
</script>

<template>
  <div class="flex flex-col bg-primary-strong flex-1/3 p-4 gap-4">
    <h2 class="font-mono text-ground text-sm">02 // STATUS</h2>
    <p class="flex flex-col font-display text-4xl text-ground">
      <span>OPEN</span>
      <span>TO</span>
      <span>WORK</span>
    </p>
    <Link
      as="a"
      class="w-full justify-center mt-auto"
      color="neutral-inverted"
      to="mailto:seanfree@seanfree.dev"
      variant="outline"
    >
      GET IN TOUCH
      <IconEmailUser />
    </Link>
  </div>
</template>

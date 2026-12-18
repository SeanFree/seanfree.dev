<script setup lang="ts">
import Link from '@/components/ui/Link/Link.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
</script>

<template>
  <div class="flex flex-1/3 flex-col gap-4 bg-primary-strong p-4">
    <h2 class="font-mono text-sm text-ground">02 // STATUS</h2>
    <p class="flex flex-col font-display text-4xl text-ground">
      <span>OPEN</span>
      <span>TO</span>
      <span>WORK</span>
    </p>
    <Link
      as="a"
      class="mt-auto w-full justify-center"
      color="neutral-inverted"
      to="mailto:seanfree@seanfree.dev"
      variant="outline"
    >
      GET IN TOUCH
      <Icon name="email" />
    </Link>
  </div>
</template>

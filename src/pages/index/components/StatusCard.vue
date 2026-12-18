<script setup lang="ts">
import Link from '@/components/ui/Link/Link.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'
</script>

<template>
  <div class="flex flex-1/3 flex-col gap-4 bg-primary-strong p-4">
    <ConsoleLabel as="h2" variant="comment" class="*:text-ground">
      STATUS
    </ConsoleLabel>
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

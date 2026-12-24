<script setup lang="ts">
import { useRoute } from 'vue-router'

import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import Link from '@/components/ui/Link/Link.vue'

const route = useRoute()
</script>

<template>
  <section
    class="flex h-full flex-col items-center justify-center gap-2 py-2 md:gap-4
      md:py-4"
  >
    <h2 class="p-2 heading-2xl font-display hazard-tape-warning md:p-4">
      <span class="flex items-center gap-2 bg-ground p-2 text-contrast md:p-4">
        <Icon class="size-12" name="warning" />
        404
      </span>
    </h2>

    <ConsoleLabel as="p" class="mb-0 max-w-full break-all">
      GET {{ route.path }} [NOT FOUND]
    </ConsoleLabel>

    <p class="text-lg text-contrast">The requested page does not exist</p>

    <Link as="RouterLink" start-icon="caretLeft" to="/" variant="outline">
      Return to index
    </Link>
  </section>
</template>

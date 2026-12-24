<script setup lang="ts">
import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import Card from '@/components/ui/Card/Card.vue'
</script>

<template>
  <Card
    color="danger"
    :footer-divider="false"
    :header-divider="false"
    variant="outline"
  >
    <template #header>
      <ConsoleLabel as="h3" class="font-mono text-sm">
        THREAT ASSESSMENT
      </ConsoleLabel>
    </template>
    <p class="mb-4 flex flex-col gap-2 font-mono">
      <span aria-hidden="true" class="flex flex-wrap items-center gap-2">
        <span
          v-for="n in 10"
          :key="n"
          class="h-6 grow border-2 border-danger"
          :class="{
            'bg-danger': n < 10,
          }"
        />
      </span>
      <span class="flex justify-between gap-2 text-sm">
        <span class="text-neutral-stronger">LEVEL 9/10</span>
        <span class="text-right text-danger">DANGEROUSLY CUTE</span>
      </span>
    </p>
    <p class="font-sans text-contrast">
      Do not approach. Do not make eye contact. Subject can detect the sound of
      footsteps and the smell of food from significant distances.
    </p>
    <template #footer>
      <p class="mb-0 text-right font-wildcard text-4xl text-contrast">
        CASE_SXF-0001
      </p>
    </template>
  </Card>
</template>

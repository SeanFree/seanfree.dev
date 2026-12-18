<script setup lang="ts">
import Button from '@/components/ui/Button/Button.vue'
import Card from '@/components/ui/Card/Card.vue'
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'

const idItems = [
  {
    label: 'ROLE',
    text: 'Senior SWE',
  },
  {
    label: 'STACK',
    text: 'Vue / TS',
  },
  {
    label: 'EXP',
    text: '10 years',
  },
]
</script>

<template>
  <Card as="section" variant="outline" color="secondary">
    <template #header>
      <ConsoleLabel as="h4" variant="comment">SEAN_FREE</ConsoleLabel>
    </template>

    <div class="col-span-6 flex items-start justify-between gap-4 md:gap-8">
      <img
        src="/sean-free-photo.png"
        class="size-38 grayscale-100 md:size-38"
        alt="Portrait of Sean Free"
      />
      <div class="flex flex-col gap-2">
        <ul
          class="flex flex-col gap-2 font-mono text-sm text-contrast
            md:text-base"
        >
          <li v-for="{ label, text } in idItems" :key="label">
            <span class="text-neutral-strong">{{ label }}</span>
            <ConsoleLabel>{{ text }}</ConsoleLabel>
          </li>
        </ul>
        <p class="w-full font-wildcard text-4xl text-contrast">
          {{ 'sean alexander free' }}
        </p>
      </div>
    </div>
    <template #footer>
      <Button
        class="w-full"
        color="secondary"
        start-icon="download"
        size="lg"
        variant="solid"
      >
        DOWNLOAD FILE
      </Button>
    </template>
  </Card>
</template>

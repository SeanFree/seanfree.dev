<script setup lang="ts">
import Button from '@/components/ui/Button/Button.vue'
import Card from '@/components/ui/Card/Card.vue'
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'

const idItems = [
  {
    index: 'ROLE',
    text: 'Senior SWE',
  },
  {
    index: 'STACK',
    text: 'Vue / TS',
  },
  {
    index: 'EXP',
    text: '10 years',
  },
]
</script>

<template>
  <Card as="section" variant="outline" color="secondary">
    <template #header>
      <ConsoleLabel as="h4" index="ID" variant="comment">
        SXF-{{ new Date().getFullYear() }}
      </ConsoleLabel>
    </template>

    <div class="col-span-6 flex items-start justify-between gap-4 md:gap-8">
      <img
        src="/sean-free-photo.png"
        class="size-38 grayscale-100 md:size-38"
        alt="Portrait of Sean Free"
      />
      <div>
        <p
          class="w-full font-wildcard text-[3.5rem]/14 text-contrast
            md:text-[3.25rem]"
        >
          SEAN FREE
        </p>
        <ul class="font-sans text-sm text-contrast md:text-base">
          <li v-for="{ index, text } in idItems" :key="index">
            <ConsoleLabel :index>{{ text }}</ConsoleLabel>
          </li>
        </ul>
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

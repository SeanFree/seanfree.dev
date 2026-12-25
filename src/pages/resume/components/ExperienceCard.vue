<script setup lang="ts">
import Card from '@/components/ui/Card/Card.vue'

export interface ExperienceItem {
  companyName: string
  dateEnd: string
  dateStart: string
  notes: string[]
  position: string
}

defineProps<{
  index: number
  item: ExperienceItem
}>()
</script>

<template>
  <Card as="section" color="primary" variant="marker">
    <template #header>
      <h4 class="flex flex-col items-start justify-between gap-1 heading-sm">
        <span
          class="flex w-full items-center justify-between font-mono text-sm"
        >
          <span class="font-bold text-primary-stronger">
            EXP-{{ String(index).padStart(2, '0') }}
          </span>
          <span class="font-bold">
            {{ item.dateStart }} - {{ item.dateEnd }}
          </span>
        </span>
        <span>
          <span class="text-contrast">{{ item.position }}</span>
          <span class="text-muted">&nbsp;@ {{ item.companyName }}</span>
        </span>
      </h4>
    </template>
    <ul class="list-inside list-square space-y-2 pl-2 text-contrast">
      <li v-for="(note, i) in item.notes" :key="i">
        {{ note }}
      </li>
    </ul>
  </Card>
</template>

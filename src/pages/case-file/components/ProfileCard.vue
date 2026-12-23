<script setup lang="ts">
import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import Card from '@/components/ui/Card/Card.vue'

const profileItems = [
  {
    description: 'THE VOID, BLACK LOAF',
    label: 'ALIAS',
  },
  {
    description: 'FELIS CATUS',
    label: 'SPECIES',
  },
  {
    description: 'NOV 3 2016',
    label: 'DOB',
  },
  {
    description: '10LB',
    label: 'WEIGHT',
  },
  {
    description: 'AT LARGE (NAPPING)',
    label: 'STATUS',
  },
  {
    description: 'TOP OF THE FRIDGE',
    label: 'LAST SEEN',
  },
  {
    description: 'CHICKEN AND SCRITCHES',
    label: 'MOTIVE',
  },
  {
    description: 'S. FREE (COMPROMISED)',
    label: 'HANDLER',
  },
]
</script>

<template>
  <Card variant="outline">
    <template #header>
      <ConsoleLabel variant="comment">PROFILE</ConsoleLabel>
    </template>
    <dl>
      <div
        v-for="{ label, description } in profileItems"
        :key="label"
        class="flex items-center justify-between border-b-2 border-dashed
          border-danger py-2"
      >
        <dt class="font-mono font-bold">{{ label }}</dt>
        <dd class="font-sans text-contrast">{{ description }}</dd>
      </div>
    </dl>
  </Card>
</template>

<script setup lang="ts">
import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import Card from '@/components/ui/Card/Card.vue'

type ChargeRow = {
  charge: string
  counts: string
  status: string
}

const headings: {
  key: keyof ChargeRow
  label: string
}[] = [
  {
    key: 'charge',
    label: 'CHARGE',
  },
  {
    key: 'counts',
    label: 'COUNTS',
  },
  {
    key: 'status',
    label: 'STATUS',
  },
]

const rows: ChargeRow[] = [
  {
    charge: 'KNOCKING ITEMS OFF COUNTERS',
    counts: '1,624',
    status: 'CHARGED',
  },
  {
    charge: 'BELLIGERENT ZOOMIES',
    counts: '4,826',
    status: 'ONGOING',
  },
  {
    charge: 'BREAKING AND ENTERING (PANTRY)',
    counts: '2,425',
    status: 'CHARGED',
  },
  {
    charge: 'OBSTRUCTION (OF KEYBOARD)',
    counts: '1,298',
    status: 'CHARGED',
  },
  {
    charge: 'BOMBASTIC SIDE EYE',
    counts: '9,467',
    status: 'UNRESOLVED',
  },
]
</script>

<template>
  <Card variant="outline">
    <template #header>
      <span class="flex items-center justify-between">
        <ConsoleLabel as="h3" variant="comment">CHARGES</ConsoleLabel>
        <p class="font-mono text-sm">5 OPEN &bull; 0 RESOLVED</p>
      </span>
    </template>
    <table class="w-full font-mono">
      <thead>
        <tr class="border-b-2 border-b-neutral-soft">
          <th
            v-for="{ key, label } in headings"
            :key
            class="px-4 py-2 text-left font-mono text-xs whitespace-nowrap
              first:pl-2"
          >
            {{ label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, i) in rows"
          :key="i"
          class="border-b-2 border-b-neutral-soft font-mono text-sm"
        >
          <td
            v-for="{ key } in headings"
            :key="`${key}-${i}`"
            class="px-4 py-3 align-top text-neutral-strongest first:pl-2"
            :class="{
              'text-danger!': row[key] === 'UNRESOLVED',
              'text-warning!': row[key] === 'CHARGED',
            }"
          >
            {{ row[key] }}
          </td>
        </tr>
      </tbody>
    </table>
  </Card>
</template>

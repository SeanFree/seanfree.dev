<script setup lang="ts">
import { computed } from 'vue'
import ColorRow from './ColorRow.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import { rampLevels } from '../docs/utils.ts'

import type { UiRampName } from '@/types/ui.ts'

const chromaticRamps: UiRampName[] = [
  'flare-red',
  'thermite-orange',
  'voltage-yellow',
  'acid-green',
  'isotope-green',
  'coolant-cyan',
  'electric-blue',
  'ion-indigo',
  'ultra-violet',
]

const neutralRamps: UiRampName[] = ['slate', 'stone', 'cinder']

const headings = computed(() => ['NAME', 'HUE', 'PEAK C'])
</script>

<template>
  <section class="flex flex-col">
    <SectionHeader as="h4" index="01" text="RAMPS" :divider="false">
      <template #end>
        <span class="font-mono whitespace-nowrap">P3 = OUTSIDE SRGB</span>
      </template>
    </SectionHeader>

    <div class="scroll-x focus-ring" role="region" aria-label="Color ramps">
      <table class="mb-8 w-full whitespace-nowrap">
        <thead>
          <tr class="border-b border-b-neutral-soft">
            <th
              v-for="heading in headings"
              :key="heading"
              class="px-4 py-2 text-left font-mono text-xs first:pl-2"
            >
              {{ heading }}
            </th>
            <th
              v-for="level in rampLevels"
              :key="level"
              class="w-14 p-2 text-right font-mono text-xs"
            >
              {{ level }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th
              :colspan="headings.length + rampLevels.length"
              scope="rowgroup"
              class="bg-neutral-softer p-2 text-left font-mono text-xs
                text-contrast"
            >
              // CHROMATIC
            </th>
          </tr>
          <ColorRow
            v-for="name in chromaticRamps"
            :key="name"
            :ramp-name="name"
          />
        </tbody>

        <tbody>
          <tr>
            <th
              :colspan="headings.length + rampLevels.length"
              scope="rowgroup"
              class="bg-neutral-softer p-2 text-left font-mono text-xs
                text-contrast"
            >
              // NEUTRAL
            </th>
          </tr>
          <ColorRow
            v-for="name in neutralRamps"
            :key="name"
            :ramp-name="name"
          />
        </tbody>
      </table>
    </div>
  </section>
</template>

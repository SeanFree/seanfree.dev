<script setup lang="ts">
import { computed } from 'vue'

import type { UiRampName } from '@/types/ui.ts'

import SectionHeader from '@/components/app/SectionHeader.vue'

import { rampLevels } from '../utils.ts'
import ColorRow from './ColorRow.vue'

const chromaticRamps: UiRampName[] = [
  'flare-red',
  'thermite-orange',
  'sodium-amber',
  'voltage-yellow',
  'acid-green',
  'reagent-green',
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
    <SectionHeader as="h4" text="RAMPS" />

    <div aria-label="Color ramps" class="scroll-x focus-ring" role="region">
      <table class="mb-8 w-full whitespace-nowrap">
        <thead>
          <tr class="border-b-2 border-b-neutral-softest">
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
              class="border-b-2 border-b-neutral-softest bg-surface p-2
                text-left font-mono text-xs text-contrast"
              :colspan="headings.length + rampLevels.length"
              scope="rowgroup"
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
              class="border-b-2 border-b-neutral-softest bg-surface p-2
                text-left font-mono text-xs text-contrast"
              :colspan="headings.length + rampLevels.length"
              scope="rowgroup"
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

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

    <div class="scroll-x">
      <table class="mb-8 w-full whitespace-nowrap">
        <caption class="font-mono text-sm text-left">
          //
          <span class="text-contrast">CHROMATIC</span>
        </caption>
        <thead>
          <tr class="border-b border-b-neutral-soft">
            <th
              v-for="heading in headings"
              :key="heading"
              class="font-mono text-xs py-2 px-4 first:pl-0 text-left"
            >
              {{ heading }}
            </th>
            <th
              v-for="level in rampLevels"
              :key="level"
              class="font-mono text-xs py-2 px-2 first:pl-0 text-right w-14"
            >
              {{ level }}
            </th>
          </tr>
        </thead>
        <tbody>
          <ColorRow
            v-for="name in chromaticRamps"
            :key="name"
            :ramp-name="name"
          />
        </tbody>
      </table>
    </div>

    <div class="scroll-x">
      <table class="mb-8 w-full whitespace-nowrap">
        <caption class="font-mono text-sm text-left">
          //
          <span class="text-contrast">NEUTRAL</span>
        </caption>
        <thead>
          <tr class="border-b border-b-neutral-soft">
            <th
              v-for="heading in headings"
              :key="heading"
              class="font-mono text-xs py-2 px-4 first:pl-0 text-left"
            >
              {{ heading }}
            </th>
            <th
              v-for="level in rampLevels"
              :key="level"
              class="font-mono text-xs py-2 px-2 first:pl-0 text-right w-14"
            >
              {{ level }}
            </th>
          </tr>
        </thead>
        <tbody>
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

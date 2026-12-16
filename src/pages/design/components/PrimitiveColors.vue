<script setup lang="ts">
import { computed } from 'vue'
import ColorRow from './ColorRow.vue'
import tokens from '@/styles/generated/tokens.json'
import type { UiRampName } from '@/types/ui.ts'
import SectionHeader from '@/components/SectionHeader.vue'
import { textColor } from '@/styles/color/utilities.css'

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

const levels = computed(() => Object.keys(tokens.color['acid-green']))

const headings = computed(() => ['NAME', 'HUE', 'PEAK C', ...levels.value])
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
          <span :class="textColor.contrast">CHROMATIC</span>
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
          </tr>
        </thead>
        <tbody>
          <ColorRow v-for="name in chromaticRamps" :key="name" :name />
        </tbody>
      </table>
    </div>

    <div class="scroll-x">
      <table class="mb-8 w-full whitespace-nowrap">
        <caption class="font-mono text-sm text-left">
          //
          <span :class="textColor.contrast">NEUTRAL</span>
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
          </tr>
        </thead>
        <tbody>
          <ColorRow v-for="name in neutralRamps" :key="name" :name />
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ComponentApiMember } from '@/types/componentApi'

import SectionHeader from '@/components/app/SectionHeader.vue'

defineProps<{
  items: ComponentApiMember[]
  name: string
}>()

const headings = ['EVENT', 'TYPE']
</script>

<template>
  <div aria-label="Events" class="scroll-x focus-ring" role="region">
    <SectionHeader as="h4" :text="`${name}::EVENTS`" />
    <table class="w-full">
      <thead>
        <tr class="border-b-2 border-b-neutral-soft">
          <th
            v-for="label in headings"
            :key="label"
            class="px-4 py-2 text-left font-mono text-xs whitespace-nowrap
              first:pl-2"
          >
            {{ label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="event in items"
          :key="event.name"
          class="border-b-2 border-b-neutral-soft font-mono text-sm"
        >
          <td class="px-4 py-3 align-top text-contrast first:pl-2">
            <span class="font-bold whitespace-nowrap">@{{ event.name }}</span>
            <p
              v-if="event.description"
              class="mt-1 font-sans text-xs text-neutral-strong"
            >
              {{ event.description }}
            </p>
          </td>
          <td class="px-4 py-3 align-top">
            <code class="text-xs wrap-break-word text-info-stronger">
              {{ event.type }}
            </code>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

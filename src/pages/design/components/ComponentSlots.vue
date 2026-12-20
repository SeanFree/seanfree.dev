<script setup lang="ts">
import type { ComponentApiMember } from '@/types/componentApi'

import SectionHeader from '@/components/app/SectionHeader.vue'

defineProps<{
  name: string
  items: ComponentApiMember[]
  values: Record<string, string>
}>()

const emit = defineEmits<{
  update: [name: string, value: string]
}>()

const setFromInput = (slotName: string, event: Event) => {
  emit('update', slotName, (event.target as HTMLInputElement).value)
}

const headings = ['SLOT', 'TYPE', 'CONTROL']
</script>

<template>
  <div class="scroll-x focus-ring" role="region" aria-label="Slots">
    <SectionHeader as="h4" :text="`${name}::SLOTS`" />
    <table class="w-full">
      <thead>
        <tr class="border-b border-b-neutral-soft">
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
          v-for="slot in items"
          :key="slot.name"
          class="border-b-2 border-b-neutral-soft font-mono text-sm"
        >
          <td class="px-4 py-3 align-top text-neutral-strongest first:pl-2">
            <span class="font-bold whitespace-nowrap">#{{ slot.name }}</span>
            <p
              v-if="slot.description"
              class="mt-1 font-sans text-xs text-neutral-strong"
            >
              {{ slot.description }}
            </p>
          </td>
          <td class="px-4 py-3 align-top">
            <code class="text-xs wrap-break-word text-info-stronger">
              {{ slot.type }}
            </code>
          </td>
          <td class="px-4 py-3 align-top">
            <input
              v-if="slot.name in values"
              type="text"
              class="h-8 w-40 bg-neutral-soft px-3 text-sm
                text-neutral-strongest focus-ring"
              :aria-label="`${slot.name} slot`"
              :value="values[slot.name]"
              @input="setFromInput(slot.name, $event)"
            />
            <span v-else class="text-xs text-neutral-strong">—</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

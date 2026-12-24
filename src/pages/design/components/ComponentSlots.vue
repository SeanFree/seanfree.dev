<script setup lang="ts">
import type { ComponentApiMember } from '@/types/componentApi'

import SectionHeader from '@/components/app/SectionHeader.vue'
import Input from '@/components/ui/Input/Input.vue'

defineProps<{
  items: ComponentApiMember[]
  name: string
  values: Record<string, string>
}>()

const emit = defineEmits<{
  update: [name: string, value: string]
}>()

const headings = ['SLOT', 'TYPE', 'CONTROL']
</script>

<template>
  <div aria-label="Slots" class="scroll-x focus-ring" role="region">
    <SectionHeader as="h4" :text="`${name}::SLOTS`" />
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
            <Input
              v-if="slot.name in values"
              :aria-label="`${slot.name} slot`"
              class="w-40"
              clearable
              :model-value="values[slot.name]"
              size="sm"
              @update:model-value="emit('update', slot.name, $event ?? '')"
            />
            <span v-else class="text-xs text-neutral-strong">—</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

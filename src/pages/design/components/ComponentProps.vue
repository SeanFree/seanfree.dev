<script setup lang="ts">
import { computed } from 'vue'

import type { ComponentApiOption, ComponentApiProp } from '@/types/componentApi'

import SectionHeader from '@/components/app/SectionHeader.vue'
import Button from '@/components/ui/Button/Button.vue'
import Select from '@/components/ui/Select/Select.vue'

type ControlKind = 'toggle' | 'select' | 'text' | 'number' | 'none'

interface PropRow extends ComponentApiProp {
  kind: ControlKind
}

const { defaults, items } = defineProps<{
  defaults: Record<string, unknown>
  items: ComponentApiProp[]
  name: string
  values: Record<string, unknown>
}>()

const emit = defineEmits<{
  update: [name: string, value: unknown]
}>()

const getKind = ({
  open,
  options,
  primitives,
}: ComponentApiProp): ControlKind => {
  if (options && !open) {
    return options.every((option) => typeof option === 'boolean')
      ? 'toggle'
      : 'select'
  }
  if (primitives.includes('string')) return 'text'
  if (primitives.includes('number')) return 'number'

  return 'none'
}

const rows = computed(() =>
  items.reduce((acc, item) => {
    acc.push({ ...item, kind: getKind(item) })

    return acc
  }, [] as PropRow[]),
)

const toSelectOptions = (options: ComponentApiOption[] = []) =>
  options.map((option) => ({ label: String(option), value: String(option) }))

const setFromSelect = (row: PropRow, value: unknown) => {
  emit(
    'update',
    row.name,
    row.options?.find((option) => String(option) === value),
  )
}

const setFromCheckbox = (row: PropRow, event: Event) => {
  emit('update', row.name, (event.target as HTMLInputElement).checked)
}

const setFromInput = (row: PropRow, event: Event) => {
  const { value } = event.target as HTMLInputElement

  if (value === '') emit('update', row.name, undefined)
  else emit('update', row.name, row.kind === 'number' ? Number(value) : value)
}

const formatDefault = (row: PropRow) =>
  JSON.stringify(defaults[row.name]) ?? row.default ?? '—'

const headings = ['PROP', 'TYPE', 'DEFAULT', 'CONTROL']
</script>

<template>
  <div aria-label="Props" class="scroll-x focus-ring" role="region">
    <SectionHeader as="h4" :text="`${name}::PROPS`" />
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
          v-for="row in rows"
          :key="row.name"
          class="border-b-2 border-b-neutral-soft font-mono text-sm"
        >
          <td class="px-4 py-3 align-top text-neutral-strongest first:pl-2">
            <span class="font-bold whitespace-nowrap">
              {{ row.name }}
              <span v-if="row.required" class="text-danger-strong">*</span>
            </span>
            <p
              v-if="row.description"
              class="mt-1 font-sans text-xs text-neutral-strongest"
            >
              {{ row.description }}
            </p>
          </td>
          <td class="px-4 py-3 align-top">
            <code
              class="line-clamp-3 max-w-72 text-xs wrap-break-word
                text-info-stronger"
              :title="row.type"
            >
              {{ row.type }}
            </code>
          </td>
          <td class="px-4 py-3 align-top text-xs text-neutral-strongest">
            <code class="wrap-break-word">{{ formatDefault(row) }}</code>
          </td>
          <td class="px-4 py-3 align-top">
            <div class="flex items-center gap-2">
              <input
                v-if="row.kind === 'toggle'"
                :aria-label="row.name"
                :checked="values[row.name] === true"
                class="size-4 cursor-pointer accent-primary-strong focus-ring"
                type="checkbox"
                @change="setFromCheckbox(row, $event)"
              />
              <Select
                v-else-if="row.kind === 'select'"
                :aria-label="row.name"
                class="w-40"
                clearable
                :model-value="
                  values[row.name] === undefined
                    ? undefined
                    : String(values[row.name])
                "
                :options="toSelectOptions(row.options)"
                placeholder="default"
                size="sm"
                @update:model-value="setFromSelect(row, $event)"
              />
              <input
                v-else-if="row.kind === 'text' || row.kind === 'number'"
                :aria-label="row.name"
                class="h-8 w-40 bg-neutral-soft px-3 text-sm
                  text-neutral-strongest focus-ring"
                :type="row.kind"
                :value="values[row.name] ?? ''"
                @input="setFromInput(row, $event)"
              />
              <span v-else class="text-xs text-neutral-strong">—</span>

              <Button
                v-if="
                  (row.kind === 'text' || row.kind === 'number') &&
                  values[row.name] !== undefined
                "
                :aria-label="`Reset ${row.name}`"
                color="neutral"
                size="sm"
                start-icon="close"
                variant="ghost"
                @click="emit('update', row.name, undefined)"
              />
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

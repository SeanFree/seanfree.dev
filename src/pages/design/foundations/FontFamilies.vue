<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

interface FontFamily {
  example: string
  exampleClass: string
  name: string
  shortName: string
  usage: string
  variableWidth: boolean
}

const fontFamilies: FontFamily[] = [
  {
    example: 'SS AA FF 0123456789',
    exampleClass: 'text-4xl',
    name: 'BBH Bartle',
    shortName: 'display',
    usage: 'Headings, Hero text',
    variableWidth: false,
  },
  {
    example: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    exampleClass: '',
    name: 'Space Grotesk',
    shortName: 'sans',
    usage: 'Body',
    variableWidth: true,
  },
  {
    example: 'const sxf = dev(10);',
    exampleClass: '',
    name: 'Victor Mono',
    shortName: 'mono',
    usage: 'Labels, Interactive',
    variableWidth: true,
  },
  {
    example: 'DS_CATALYST-alpha',
    exampleClass: '',
    name: 'Libre Barcode 128 Text',
    shortName: 'wildcard',
    usage: 'Decorative',
    variableWidth: false,
  },
] as const

const headings: {
  key: keyof FontFamily
  label: string
}[] = [
  {
    key: 'name',
    label: 'NAME',
  },
  {
    key: 'variableWidth',
    label: 'VARIABLE',
  },
  {
    key: 'usage',
    label: 'USAGE',
  },
  {
    key: 'example',
    label: 'EXAMPLE',
  },
]
</script>

<template>
  <div aria-label="Font families" class="scroll-x focus-ring" role="region">
    <SectionHeader as="h4" text="ds::FAMILIES" />

    <p class="text-lg text-contrast">
      Four distinct font families with dedicated roles:
    </p>
    <ul class="mb-2 list-inside list-square pl-2 text-contrast md:mb-4">
      <li>Display for headings and hero text</li>
      <li>Sans for body text and general content</li>
      <li>Mono for numbers, labels, and interactive elements</li>
      <li>Wildcard for decorative text elements</li>
    </ul>
    <table class="w-full whitespace-nowrap">
      <thead>
        <tr class="border-b border-b-neutral-softest">
          <th
            v-for="{ key, label } in headings"
            :key
            class="px-4 py-2 text-left font-mono text-xs first:pl-2"
          >
            {{ label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in fontFamilies"
          :key="row.name"
          class="border-b-2 border-b-neutral-softest font-mono text-sm"
        >
          <td
            v-for="{ key } in headings"
            :key
            class="min-w-20 px-4 py-3 text-contrast first:pl-2"
            :class="{
              'font-display text-2xl':
                key === 'example' && row.shortName === 'display',
              'font-sans': key === 'example' && row.shortName === 'sans',
              'font-mono text-sm':
                key === 'example' && row.shortName === 'mono',
              'font-wildcard text-3xl':
                key === 'example' && row.shortName === 'wildcard',
            }"
          >
            <div v-if="key === 'name'" class="flex flex-col gap-1">
              <span class="text-contrast">{{ row.name }}</span>
              <span class="text-primary-strong uppercase">
                {{ row.shortName }}
              </span>
            </div>
            <span v-else>{{ row[key] }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'

interface FontFamily {
  name: string
  shortName: string
  variableWidth: boolean
  example: string
  exampleClass: string
  usage: string
}

const fontFamilies: FontFamily[] = [
  {
    name: 'BBH Bartle',
    shortName: 'display',
    variableWidth: false,
    example: 'SS AA FF 0123456789',
    exampleClass: 'text-4xl',
    usage: 'Headings, Hero text',
  },
  {
    name: 'Space Grotesk',
    shortName: 'sans',
    variableWidth: true,
    example: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    exampleClass: '',
    usage: 'Body',
  },
  {
    name: 'Victor Mono',
    shortName: 'mono',
    variableWidth: true,
    example: 'const sxf = dev(10);',
    exampleClass: '',
    usage: 'Labels, Interactive',
  },
  {
    name: 'Libre Barcode 128 Text',
    shortName: 'wildcard',
    variableWidth: false,
    example: 'DS_CATALYST-alpha',
    exampleClass: '',
    usage: 'Decorative',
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
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl tracking-wider text-contrast">Typography</h3>
    <p class="text-lg text-contrast">
      Four distinct font families with dedicated roles:
    </p>
    <ul class="list-inside list-square pl-2 text-contrast">
      <li>Display for headings and hero text</li>
      <li>Sans for body text and general content</li>
      <li>Mono for numbers, labels, and interactive elements</li>
      <li>Wildcard for decorative text elements</li>
    </ul>
    <ConsoleLabel as="h4" index="T0" variant="comment">Families</ConsoleLabel>
    <div class="scroll-x focus-ring" role="region" aria-label="Font families">
      <table class="w-full whitespace-nowrap">
        <thead>
          <tr class="border-b border-b-neutral-soft">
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
            class="border-b-2 border-b-neutral-soft font-mono text-sm"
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
  </section>
</template>

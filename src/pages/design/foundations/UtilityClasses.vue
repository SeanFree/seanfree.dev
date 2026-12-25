<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import { getFontSizes } from '../utils'

const getFontFamily = (className: string) => {
  const el = document.createElement('div')
  el.className = className
  el.style.position = 'absolute'
  el.style.visibility = 'hidden'
  document.body.append(el)

  const fontFamily = getComputedStyle(el).getPropertyValue('font-family')

  document.body.removeChild(el)

  return fontFamily
}

interface UtilityItem {
  className: string
  desktop: string
  example: string
  fontFamily: string
  mobile: string
}

const toUtilityItem = (className: string, example: string): UtilityItem => ({
  className,
  ...getFontSizes(className),
  example,
  fontFamily: getFontFamily(className),
})

const groups = [
  {
    classNames: ['display-xl', 'display-lg', 'display-md', 'display-sm'],
    example: 'SXF',
    label: 'DISPLAY',
  },
  {
    classNames: [
      'heading-2xl',
      'heading-xl',
      'heading-lg',
      'heading-md',
      'heading-sm',
      'heading-xs',
      'heading-2xs',
    ],
    example: 'Acid',
    label: 'HEADING',
  },
  {
    classNames: ['body-lg', 'body-md', 'body-sm'],
    example: 'The quick brown fox',
    label: 'BODY',
  },
].map(({ classNames, example, label }) => ({
  label,
  utilities: classNames.map((className) => toUtilityItem(className, example)),
}))

const headings: {
  key: keyof UtilityItem
  label: string
}[] = [
  {
    key: 'className',
    label: 'CLASS NAME',
  },
  {
    key: 'fontFamily',
    label: 'FONT FAMILY',
  },
  {
    key: 'mobile',
    label: 'MOBILE',
  },
  {
    key: 'desktop',
    label: 'DESKTOP',
  },
  {
    key: 'example',
    label: 'EXAMPLE',
  },
]
</script>

<template>
  <div aria-label="Text utilities" class="scroll-x focus-ring" role="region">
    <SectionHeader as="h4" text="ds::UTILITIES" />
    <p class="text-lg text-contrast">
      Custom utility classes for consistent text styles.
    </p>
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
      <tbody v-for="{ label, utilities } in groups" :key="label">
        <tr>
          <th
            class="border-b-2 border-b-neutral-softest bg-surface p-2 text-left
              font-mono text-xs text-contrast"
            :colspan="headings.length"
            scope="rowgroup"
          >
            // {{ label }}
          </th>
        </tr>
        <tr
          v-for="row in utilities"
          :key="row.className"
          class="border-b-2 border-b-neutral-softest font-mono text-sm"
        >
          <td
            v-for="{ key } in headings"
            :key
            class="min-w-20 px-4 py-3 text-contrast first:pl-2"
          >
            <span
              :class="{
                [row.className]: key === 'example',
              }"
            >
              {{ row[key] }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

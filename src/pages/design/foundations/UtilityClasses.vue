<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

const utilityClasses = [
  'display-xl',
  'display-lg',
  'display-md',
  'display-sm',
  'heading-2xl',
  'heading-xl',
  'heading-lg',
  'heading-md',
  'heading-sm',
  'heading-xs',
  'heading-2xs',
  'body-lg',
  'body-md',
  'body-sm',
]

const getUtilityValues = (className: string) => {
  const el = document.createElement('div')
  el.className = className
  el.style.position = 'absolute'
  el.style.visibility = 'hidden'
  document.body.append(el)

  const style = getComputedStyle(el)
  const fontFamily = style.getPropertyValue('font-family')
  const fontSize = style.getPropertyValue('font-size')

  document.body.removeChild(el)

  return { fontFamily, fontSize }
}

interface UtilityItem {
  className: string
  example: string
  fontFamily: string
  fontSize: string
}

const utilities: UtilityItem[] = utilityClasses.map((className) => ({
  className,
  ...getUtilityValues(className),
  example: className.replace('-', ' '),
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
    key: 'fontSize',
    label: 'FONT SIZE',
  },
  {
    key: 'example',
    label: 'EXAMPLE',
  },
]
</script>

<template>
  <div aria-label="Font families" class="scroll-x focus-ring" role="region">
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
      <tbody>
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

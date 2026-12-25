<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import { getStateOpacity } from '../utils'
import TokenLabel from './TokenLabel.vue'

const classNames = [
  'state-layer-primary',
  'state-layer-secondary',
  'state-layer-neutral',
]

const states = [
  { label: 'REST', opacity: '' },
  { label: 'HOVER', opacity: 'before:opacity-(--state-layer-hover-opacity)!' },
  {
    label: 'ACTIVE',
    opacity: 'before:opacity-(--state-layer-active-opacity)!',
  },
]
</script>

<template>
  <section>
    <SectionHeader as="h4" text="state::LAYER" />
    <p class="text-lg text-contrast">
      A color overlay for hover and press, drawn behind the content. Works with
      any color name.
    </p>
    <ul>
      <li
        v-for="className in classNames"
        :key="className"
        class="grid grid-cols-4 items-center gap-2 border-b-2 border-b-subtle
          py-3 md:grid-cols-[12rem_repeat(4,minmax(0,1fr))] md:gap-4"
      >
        <TokenLabel class="col-span-full md:col-span-1" :name="className" />
        <div
          v-for="{ label, opacity } in states"
          :key="label"
          class="pointer-events-none grid h-16 place-items-center border-2
            border-subtle font-mono text-xs"
          :class="[className, opacity]"
        >
          {{ label }}
        </div>
        <button
          :aria-label="`Try ${className}`"
          class="h-16 cursor-pointer border-2 border-default font-mono text-xs
            focus-ring"
          :class="className"
          type="button"
        >
          TRY IT
        </button>
      </li>
    </ul>
    <div class="mt-4 flex flex-wrap gap-x-4 gap-y-1">
      <TokenLabel
        name="--state-layer-hover-opacity"
        :target="getStateOpacity('hover')"
      />
      <TokenLabel
        name="--state-layer-active-opacity"
        :target="getStateOpacity('active')"
      />
    </div>
  </section>
</template>

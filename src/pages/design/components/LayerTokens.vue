<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import { getLayer } from '../utils'
import TokenLabel from './TokenLabel.vue'

const layers = [
  'z-splash',
  'z-toast',
  'z-popover',
  'z-overlay',
  'z-transition',
  'z-sticky',
].map((className, i, { length }) => ({
  className,
  step: length - 1 - i,
  value: getLayer(className.replace('z-', '')),
}))
</script>

<template>
  <section>
    <SectionHeader as="h4" text="ds::LAYERS" />
    <p class="text-lg text-contrast">
      Stacking order for anything that floats above the page.
    </p>
    <ul class="relative isolate h-76 border-2 border-subtle dot-matrix">
      <li
        v-for="{ className, step, value } in layers"
        :key="className"
        class="absolute h-20 w-1/2 border-2 border-default bg-surface p-2"
        :class="className"
        :style="{
          left: `${step * 9 + 2.5}%`,
          top: `${step * 2.5 + 0.75}rem`,
        }"
      >
        <TokenLabel :name="className" :target="value" />
      </li>
    </ul>
  </section>
</template>

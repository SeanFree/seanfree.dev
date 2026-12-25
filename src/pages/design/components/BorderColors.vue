<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import { getTokenTarget } from '../utils'
import TokenLabel from './TokenLabel.vue'

const tokens = [
  'border-subtle',
  'border-muted',
  'border-default',
  'border-accented',
].map((className) => ({
  className,
  target: getTokenTarget(className.replace('border-', '--border-color-')),
}))
</script>

<template>
  <section>
    <SectionHeader as="h4" text="color::BORDERS" />
    <p class="text-lg text-contrast">
      The same steps work for inset rings, e.g.
      <code class="font-mono">inset-ring-muted</code>
    </p>
    <ul class="grid grid-cols-2 gap-2 md:gap-4 xl:grid-cols-4">
      <li
        v-for="{ className, target } in tokens"
        :key="className"
        class="border-2 p-2 pb-12 md:p-4 md:pb-16"
        :class="className"
      >
        <TokenLabel :name="className" :target />
      </li>
    </ul>
  </section>
</template>

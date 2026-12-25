<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import TokenLabel from './TokenLabel.vue'

const fills = [
  'bg-primary-strong',
  'bg-secondary-strong',
  'bg-neutral-strongest',
  'bg-danger-strong',
  'bg-warning-strong',
  'bg-success-strong',
  'bg-info-strong',
]
</script>

<template>
  <section>
    <SectionHeader as="h4" text="color::FILLS" />
    <p class="text-lg text-contrast">
      Solid role fills. Text on top uses
      <code class="font-mono">text-ground</code>
    </p>
    <ul class="grid grid-cols-2 gap-1 md:grid-cols-4 xl:grid-cols-7">
      <li
        v-for="fill in fills"
        :key="fill"
        class="p-2 pt-12 text-ground"
        :class="fill"
      >
        <TokenLabel :name="fill" />
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import { getPatternVars } from '../utils'
import TokenLabel from './TokenLabel.vue'

const { className } = defineProps<{
  className: string
  description: string
  samples: string[]
}>()

const vars = getPatternVars(className)
</script>

<template>
  <section>
    <SectionHeader
      as="h4"
      :text="`pattern::${className.replace('-', '_').toUpperCase()}`"
    />
    <p class="text-lg text-contrast">{{ description }}</p>
    <ul class="grid gap-4 sm:grid-cols-3">
      <li v-for="sample in samples" :key="sample" class="flex flex-col gap-2">
        <div class="h-32 border-2 border-subtle" :class="sample" />
        <TokenLabel :name="sample" />
      </li>
    </ul>
    <dl
      class="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t-2 border-t-subtle pt-2
        font-mono text-xs"
    >
      <div v-for="{ name, value } in vars" :key="name" class="flex gap-2">
        <dt class="font-bold">{{ name }}</dt>
        <dd>{{ value }}</dd>
      </div>
    </dl>
  </section>
</template>

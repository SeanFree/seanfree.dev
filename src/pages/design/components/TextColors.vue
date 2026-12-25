<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import { getTokenTarget } from '../utils'
import TokenLabel from './TokenLabel.vue'

const toToken = (className: string) => ({
  className,
  target: getTokenTarget(className.replace('text-', '--text-color-')),
})

const tokens = [
  ...['text-subtle', 'text-muted', 'text-default', 'text-accented'].map(
    toToken,
  ),
  { className: 'text-contrast', target: 'black / white' },
  ...[
    'text-primary',
    'text-secondary',
    'text-danger',
    'text-warning',
    'text-success',
    'text-info',
  ].map(toToken),
]
</script>

<template>
  <section>
    <SectionHeader as="h4" text="color::TEXT" />
    <p class="text-lg text-contrast">
      Neutral steps for hierarchy, role colors for emphasis and status.
    </p>
    <ul>
      <li
        v-for="{ className, target } in tokens"
        :key="className"
        class="flex flex-col justify-between gap-1 border-b-2 border-b-subtle
          px-2 py-3 sm:flex-row sm:items-center"
      >
        <span class="body-lg" :class="className">
          The quick brown fox jumps over the lazy dog
        </span>
        <TokenLabel :name="className" :target />
      </li>
    </ul>
  </section>
</template>

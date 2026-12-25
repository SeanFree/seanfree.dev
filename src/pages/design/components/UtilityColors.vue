<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import { getTokenTarget } from '../utils'
import TokenLabel from './TokenLabel.vue'
</script>

<template>
  <section>
    <SectionHeader as="h4" text="color::UTILITY" />
    <p class="text-lg text-contrast">
      Focus rings and the backdrop behind dialogs.
    </p>
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="flex flex-col gap-4">
        <div class="p-2">
          <div
            class="h-20 bg-surface outline-3 outline-offset-2 outline-focus"
          />
        </div>
        <TokenLabel
          name="outline-focus"
          :target="getTokenTarget('--color-focus')"
        />
      </div>
      <div class="flex flex-col gap-4">
        <div class="p-2">
          <div class="flex h-20 justify-end hazard-tape-primary-strong">
            <div class="h-full w-1/2 bg-overlay" />
          </div>
        </div>
        <TokenLabel name="bg-overlay" target="ground at 80%" />
      </div>
    </div>
  </section>
</template>

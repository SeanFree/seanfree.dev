<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import TokenLabel from './TokenLabel.vue'
</script>

<template>
  <section>
    <SectionHeader as="h4" text="state::FOCUS" />
    <p class="text-lg text-contrast">
      Outlines for keyboard focus. Tab to a sample to see its ring.
    </p>
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="flex flex-col gap-4">
        <button
          class="h-20 border-2 border-default font-mono text-xs focus-ring"
          type="button"
        >
          FOCUS ME
        </button>
        <TokenLabel name="focus-ring" target="on the focused element" />
      </div>
      <div class="flex flex-col gap-4">
        <label class="flex h-20 items-center gap-4 font-mono text-xs">
          <input
            class="peer size-4 accent-primary-strong outline-none"
            type="checkbox"
          />
          <span
            class="grid h-full grow place-items-center border-2 border-default
              peer-focus-ring"
          >
            FOCUS THE CHECKBOX
          </span>
        </label>
        <TokenLabel
          name="peer-focus-ring"
          target="on a sibling after the focused peer"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Icon from '@/components/ui/Icon/Icon.vue'

const redactedLines = ['w-full', 'w-11/12', 'w-3/5']
const redactedTags = ['w-12', 'w-20', 'w-16', 'w-24']
</script>

<template>
  <li class="border-b-2 border-b-danger-strong pb-4">
    <article class="flex flex-col gap-4">
      <h3
        class="flex items-center justify-between gap-2 heading-lg font-display
          text-danger-strong"
      >
        <div class="mr-2 flex items-center gap-2 wrap-anywhere">
          <Icon class="size-8 md:size-10" name="warning" />
          4261787465722074686520766f6964
        </div>

        <span class="flex items-center gap-2 font-mono text-sm text-contrast">
          <span
            aria-hidden="true"
            class="block size-2 animate-pulse bg-danger"
          />
          [REDACTED]
        </span>
      </h3>

      <p class="flex flex-col gap-2">
        <span class="sr-only">[REDACTED]</span>
        <span
          v-for="width in redactedLines"
          :key="width"
          aria-hidden="true"
          class="block h-4 bg-danger"
          :class="width"
        />
      </p>

      <div class="flex items-end justify-between">
        <ul class="flex flex-wrap gap-2">
          <li
            v-for="width in redactedTags"
            :key="width"
            class="border-2 border-neutral bg-neutral-soft p-2"
          >
            <span class="sr-only">[REDACTED]</span>
            <span
              aria-hidden="true"
              class="block h-3 bg-danger"
              :class="width"
            />
          </li>
        </ul>

        <button
          class="mx-auto mt-auto flex self-end px-4 py-3 hazard-tape-danger
            hover:hazard-tape-danger-soft active:scale-95 lg:mx-[initial]"
        >
          <span
            class="flex items-center gap-1.5 bg-ground px-2 py-1 text-danger"
          >
            <Icon name="warning" />
            DANGER: DO NOT CLICK
          </span>
        </button>
      </div>
    </article>
  </li>
</template>

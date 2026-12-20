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
          <Icon name="warning" class="size-8 md:size-10" />
          4261787465722074686520766f6964
        </div>

        <span class="flex items-center gap-2 font-mono text-sm text-contrast">
          <span
            class="block size-2 animate-pulse bg-danger"
            aria-hidden="true"
          />
          [REDACTED]
        </span>
      </h3>

      <p class="flex flex-col gap-2">
        <span class="sr-only">[REDACTED]</span>
        <span
          v-for="width in redactedLines"
          :key="width"
          class="block h-4 bg-danger"
          :class="width"
          aria-hidden="true"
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
              class="block h-3 bg-danger"
              :class="width"
              aria-hidden="true"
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

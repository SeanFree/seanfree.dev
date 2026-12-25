<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core'
import { reactive } from 'vue'

import SectionHeader from '@/components/app/SectionHeader.vue'
import Button from '@/components/ui/Button/Button.vue'

import { getDuration } from '../utils'
import TokenLabel from './TokenLabel.vue'

const reducedMotion = usePreferredReducedMotion()

const tokens = [
  { animation: 'motion-safe:animate-fade-slide-in-fast', name: 'fast' },
  { animation: 'motion-safe:animate-fade-slide-in-base', name: 'base' },
  { animation: 'motion-safe:animate-fade-slide-in-slow', name: 'slow' },
]

const plays = reactive<Record<string, number>>({})

const replay = (name: string) => {
  plays[name] = (plays[name] ?? 0) + 1
}
</script>

<template>
  <section>
    <SectionHeader as="h4" text="ds::MOTION" />
    <p class="text-lg text-contrast">
      Durations for transitions and animations, e.g.
      <code class="font-mono">duration-fast</code>
      or
      <code class="font-mono">animate-fade-in-fast</code>
    </p>
    <p v-if="reducedMotion === 'reduce'" class="text-muted">
      Replay is off because your system prefers reduced motion.
    </p>
    <ul>
      <li
        v-for="{ animation, name } in tokens"
        :key="name"
        class="grid grid-cols-[1fr_auto] items-center gap-2 border-b-2
          border-b-subtle px-2 py-3 md:grid-cols-[10rem_1fr_auto] md:gap-4"
      >
        <TokenLabel :name :target="getDuration(name)" />
        <div
          class="order-last col-span-full overflow-hidden bg-surface p-2
            md:order-0 md:col-span-1"
        >
          <div
            :key="plays[name]"
            class="size-8 bg-primary-strong [--slide-x:8rem]"
            :class="animation"
          />
        </div>
        <Button
          :aria-label="`Replay ${name}`"
          :disabled="reducedMotion === 'reduce'"
          size="sm"
          variant="outline"
          @click="replay(name)"
        >
          REPLAY
        </Button>
      </li>
    </ul>
  </section>
</template>

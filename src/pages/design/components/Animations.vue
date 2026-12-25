<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core'
import { reactive } from 'vue'

import SectionHeader from '@/components/app/SectionHeader.vue'
import Button from '@/components/ui/Button/Button.vue'

import TokenLabel from './TokenLabel.vue'

interface AnimationPair {
  enter: string
  exit: string
  name: string
  /** Custom properties the animation reads */
  vars?: string
}

const reducedMotion = usePreferredReducedMotion()

const animations: AnimationPair[] = [
  {
    enter: 'animate-fade-in-slow',
    exit: 'animate-fade-out-slow',
    name: 'fade',
  },
  {
    enter: 'animate-fade-scale-in-slow',
    exit: 'animate-fade-scale-out-slow',
    name: 'fade scale',
  },
  {
    enter: 'animate-fade-slide-in-slow',
    exit: 'animate-fade-slide-out-slow',
    name: 'fade slide',
    vars: '[--slide-y:2rem]',
  },
  {
    enter: 'animate-collapsible-open-slow',
    exit: 'animate-collapsible-close-slow',
    name: 'collapsible',
    vars: '[--reka-collapsible-content-height:4rem]',
  },
]

const playing = reactive<Record<string, string>>({})
const plays = reactive<Record<string, number>>({})

const play = (name: string, className: string) => {
  playing[name] = className
  plays[name] = (plays[name] ?? 0) + 1
}
</script>

<template>
  <section>
    <SectionHeader as="h4" text="ds::ANIMATIONS" />
    <p class="text-lg text-contrast">
      Enter and exit pairs. Each one ends in a duration: fast, base or slow.
    </p>
    <ul class="grid gap-4 sm:grid-cols-2">
      <li
        v-for="{ enter, exit, name, vars } in animations"
        :key="name"
        class="flex flex-col gap-3 border-2 border-subtle p-2 md:p-4"
      >
        <div class="h-32 overflow-hidden bg-surface p-8">
          <div
            :key="plays[name]"
            class="h-16 bg-primary-strong"
            :class="[playing[name], vars]"
          />
        </div>
        <div
          v-for="{ className, label } in [
            { className: enter, label: 'ENTER' },
            { className: exit, label: 'EXIT' },
          ]"
          :key="label"
          class="flex items-center justify-between gap-2"
        >
          <TokenLabel :name="className" />
          <Button
            :aria-label="`Play ${name} ${label.toLowerCase()}`"
            :disabled="reducedMotion === 'reduce'"
            size="sm"
            variant="outline"
            @click="play(name, className)"
          >
            {{ label }}
          </Button>
        </div>
        <span v-if="vars" class="font-mono text-xs">{{ vars }}</span>
      </li>
    </ul>
  </section>
</template>

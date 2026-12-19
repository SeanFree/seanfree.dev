<script setup lang="ts">
import ConsoleLabel from './ui/ConsoleLabel/ConsoleLabel.vue'
import pkg from '../../package.json'
import ThemeSelector from './ThemeSelector.vue'
import Icon from './ui/Icon/Icon.vue'
import type { IconName } from './ui/Icon/icons.ts'

const status = import.meta.env.PROD ? 'LIVE' : 'DEV'

type SocialLink = {
  name: string
  to: string
  icon: IconName
}

const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    to: 'https://github.com/seanfree',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    to: 'https://linkedin.com/in/sean-free',
    icon: 'linkedin',
  },
  {
    name: 'CodePen',
    to: 'https://codepen.io/seanfree',
    icon: 'codepen',
  },
]
</script>

<template>
  <footer class="w-full">
    <div
      class="container grid grid-cols-12 items-center gap-2 border-t-2
        border-t-primary-strong bg-neutral-softest p-2 md:p-4"
    >
      <span class="col-span-6 flex items-center gap-4 md:col-span-3">
        <ConsoleLabel as="p" class="mb-0 text-sm" variant="prompt">
          v{{ pkg.version }}
        </ConsoleLabel>
        <p
          class="mb-0 flex items-center gap-2"
          :class="{
            'text-primary-strong': status === 'LIVE',
            'text-secondary-strong': status === 'DEV',
          }"
        >
          <span class="size-2 animate-pulse bg-current" aria-hidden="true" />
          {{ status }}
        </p>
      </span>

      <ul
        class="col-span-6 flex items-center justify-end gap-4 md:col-span-6
          md:justify-center md:gap-6"
      >
        <li v-for="{ name, to, icon } in socialLinks" :key="name" class="flex">
          <a
            :href="to"
            :aria-label="name"
            rel="noopener noreferrer"
            target="_blank"
            class="p-1 focus-ring"
          >
            <Icon :name="icon" class="text-primary-strong" size="lg" />
          </a>
        </li>
      </ul>

      <div
        class="col-span-12 flex items-center justify-between gap-4 md:col-span-3
          md:justify-end"
      >
        <ThemeSelector />

        <p class="mb-0 text-right font-wildcard text-3xl text-contrast">
          SXF-{{ new Date().getFullYear() }}
        </p>
      </div>
    </div>
  </footer>
</template>

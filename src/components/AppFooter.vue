<script setup lang="ts">
import type { IconName } from './ui/Icon/icons.ts'

import pkg from '../../package.json'
import ConsoleLabel from './app/ConsoleLabel.vue'
import ThemeSelector from './ThemeSelector.vue'
import Icon from './ui/Icon/Icon.vue'
import Link from './ui/Link/Link.vue'

const status = import.meta.env.PROD ? 'LIVE' : 'DEV'

type SocialLink = {
  icon: IconName
  name: string
  to: string
}

const socialLinks: SocialLink[] = [
  {
    icon: 'github',
    name: 'GitHub',
    to: 'https://github.com/seanfree',
  },
  {
    icon: 'linkedin',
    name: 'LinkedIn',
    to: 'https://linkedin.com/in/sean-free',
  },
  {
    icon: 'codepen',
    name: 'CodePen',
    to: 'https://codepen.io/seanfree',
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
          <span aria-hidden="true" class="size-2 animate-pulse bg-current" />
          {{ status }}
        </p>
      </span>

      <ul
        class="col-span-6 flex items-center justify-end gap-4 md:col-span-6
          md:justify-center md:gap-6"
      >
        <li v-for="{ name, to, icon } in socialLinks" :key="name" class="flex">
          <!-- eslint-disable-next-line vuejs-accessibility/aria-unsupported-elements -->
          <Link
            :aria-label="name"
            class="p-2! focus-ring"
            :href="to"
            rel="noopener noreferrer"
            target="_blank"
            variant="ghost"
          >
            <Icon class="text-primary-strong" :name="icon" size="lg" />
          </Link>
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

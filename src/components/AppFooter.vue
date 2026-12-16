<script setup lang="ts">
import IconLinkedin from '~icons/carbon/logo-linkedin'
import IconGitHub from '~icons/carbon/logo-github'
import IconCodepen from '@/assets/codepen-logo.svg'
import ConsoleLabel from './ui/ConsoleLabel/ConsoleLabel.vue'
import pkg from '../../package.json'
import { textColor } from '@/styles/color/utilities.css.ts'

const status = import.meta.env.PROD ? 'LIVE' : 'DEV'

const socialLinks = [
  {
    name: 'LinkedIn',
    to: 'https://linkedin.com/in/sean-free',
    icon: IconLinkedin,
  },
  {
    name: 'GitHub',
    to: 'https://github.com/seanfree',
    icon: IconGitHub,
    style: 'rounded-full',
  },
  {
    name: 'CodePen',
    to: 'https://codepen.io/seanfree',
    icon: IconCodepen,
    style: 'rounded-full',
  },
]
</script>

<template>
  <footer class="w-full">
    <div
      class="border-t-2 border-t-primary-strong container grid
        grid-cols-[1fr_auto_1fr] items-center p-2 md:p-4"
    >
      <span class="flex items-center gap-4">
        <ConsoleLabel as="p" class="text-sm" index="sys" variant="prompt">
          V{{ pkg.version }}
        </ConsoleLabel>
        <p
          class="flex items-center gap-2"
          :class="{
            'text-primary-strong': status === 'LIVE',
            'text-secondary-strong': status === 'DEV',
          }"
        >
          <span class="animate-pulse size-2 bg-current" aria-hidden="true" />
          {{ status }}
        </p>
      </span>

      <ul class="flex items-center justify-center gap-4">
        <li
          v-for="{ name, to, icon, style } in socialLinks"
          :key="name"
          class="flex"
        >
          <a
            :href="to"
            :aria-label="name"
            rel="noopener noreferrer"
            target="_blank"
            :class="style"
            class="focus-ring"
          >
            <component :is="icon" class="size-8 text-primary-strong" />
          </a>
        </li>
      </ul>

      <p class="font-wildcard text-3xl text-right" :class="textColor.contrast">
        SXF-{{ new Date().getFullYear() }}
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import IconLinkedin from '~icons/carbon/logo-linkedin'
import IconGitHub from '~icons/carbon/logo-github'
import IconCodepen from '@/assets/codepen-logo.svg'

import pkg from '../../package.json'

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
  },
  {
    name: 'CodePen',
    to: 'https://codepen.io/seanfree',
    icon: IconCodepen,
  },
]
</script>

<template>
  <footer class="w-full">
    <div
      class="border-t-2 border-t-primary-strong container grid
        grid-cols-[auto_1fr_auto] items-center p-2 md:p-4"
    >
      <p class="font-mono text-sm">// SYS-V{{ pkg.version }}</p>
      <ul class="flex items-center justify-center gap-4">
        <li v-for="{ name, to, icon } in socialLinks" :key="name">
          <a :href="to" rel="noopener noreferrer" target="_blank">
            <component :is="icon" class="size-8 text-primary-stronger" />
          </a>
        </li>
      </ul>
      <p class="font-barcode text-white text-3xl">
        SXF-{{ new Date().getFullYear() }}
      </p>
    </div>
  </footer>
</template>

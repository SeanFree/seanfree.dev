<script setup lang="ts">
import { useRoute } from 'vue-router'
import Logo from '@/assets/logo-basic.svg'
import Link from './ui/Link/Link.vue'
import ConsoleLabel from './ui/ConsoleLabel/ConsoleLabel.vue'

const route = useRoute()

const navLinks = [
  {
    to: '/',
    label: '01 INDEX',
  },
  {
    to: '/resume',
    label: '02 RESUME',
  },
  {
    to: '/projects',
    label: '03 PROJECTS',
  },
  {
    to: '/design',
    label: '04 DESIGN',
  },
]
</script>

<template>
  <header class="w-full">
    <div
      class="container p-2 md:p-4 flex items-center justify-between border-b
        border-b-primary-strong"
    >
      <h1 class="flex items-center gap-2 font-mono">
        <Logo class="fill-primary-strong size-12 mr-2" aria-hidden="true" />
        <ConsoleLabel as="span" index="SEANFREE.DEV" variant="comment">
          {{ route.meta.title }}
        </ConsoleLabel>
      </h1>
      <nav>
        <ul class="flex items-center gap-2">
          <li v-for="{ to, label } in navLinks" :key="to">
            <Link
              as="RouterLink"
              :active="route.matched.some(({ path }) => path === to)"
              :to
              color="primary"
            >
              {{ label }}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

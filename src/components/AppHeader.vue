<script setup lang="ts">
import Logo from '@/assets/logo-basic.svg'
import { useRoute } from 'vue-router'
import ConsoleLabel from './ui/ConsoleLabel/ConsoleLabel.vue'
import Link from './ui/Link/Link.vue'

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
      class="container flex flex-col items-center justify-between gap-2 border-b
        border-b-primary-strong bg-neutral-softest p-2 md:flex-row md:gap-4
        md:p-4"
    >
      <h1 class="flex items-center gap-1 font-mono">
        <Logo
          class="mr-2 size-8 fill-primary-strong md:size-10"
          aria-hidden="true"
        />
        <ConsoleLabel class="text-xs md:text-sm" as="span" variant="comment">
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
              size="sm"
            >
              {{ label }}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

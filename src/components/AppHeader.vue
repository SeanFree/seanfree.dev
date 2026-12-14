<script setup lang="ts">
import { useRoute } from 'vue-router'
import Logo from '@/assets/logo-basic.svg'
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
      class="container p-2 md:p-4 flex items-center justify-between border-b
        border-b-primary-stronger"
    >
      <h1 class="flex items-center gap-2 font-mono">
        <Logo class="fill-primary-stronger size-12 mr-2" aria-hidden="true" />
        SEANFREE.DEV
        <span class="font-mono text-black dark:text-white">
          // {{ route.meta.title }}
        </span>
      </h1>
      <nav>
        <ul class="flex items-center">
          <li v-for="{ to, label } in navLinks" :key="to">
            <Link
              as="RouterLink"
              :active="route.path === to"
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

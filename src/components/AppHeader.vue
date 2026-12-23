<script setup lang="ts">
import { useRoute } from 'vue-router'

import ConsoleLabel from './app/ConsoleLabel.vue'
import Icon from './ui/Icon/Icon.vue'
import Link from './ui/Link/Link.vue'

const route = useRoute()

const navLinks = [
  {
    label: '01 INDEX',
    to: '/',
  },
  {
    label: '02 RESUME',
    to: '/resume',
  },
  {
    label: '03 PROJECTS',
    to: '/projects',
  },
  {
    label: '04 DESIGN',
    to: '/design',
  },
]
</script>

<template>
  <header class="w-full">
    <div
      class="container flex flex-col items-center justify-between gap-2
        border-b-2 bg-neutral-softest p-2 md:flex-row md:gap-4 md:p-4"
      :class="{
        'border-danger': route.name === 'case-file',
        'border-primary-strong': route.name !== 'case-file',
      }"
    >
      <h1 class="flex items-center gap-1 font-mono">
        <Icon
          class="mr-2 size-8 fill-primary-strong md:size-10"
          name="seanfree"
        />
        <ConsoleLabel as="span" class="text-xs md:text-sm" variant="comment">
          {{ route.meta.title }}
        </ConsoleLabel>
      </h1>
      <nav>
        <ul class="flex items-center gap-1 sm:gap-2">
          <li v-for="{ to, label } in navLinks" :key="to">
            <Link
              :active="route.matched.some(({ path }) => path === to)"
              as="RouterLink"
              color="primary"
              size="sm"
              :to
            >
              {{ label }}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

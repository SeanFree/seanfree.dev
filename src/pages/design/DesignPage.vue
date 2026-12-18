<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
import SideNav from '@/components/ui/SideNav/SideNav.vue'
import IconDevelopment from '~icons/carbon/development'
import IconFigma from '~icons/carbon/logo-figma'
import IconNpm from '~icons/carbon/logo-npm'
import { useRoute } from 'vue-router'
import type { UiSideNavGroup } from '@/types'

// this is just a placeholder until the design system is published
const CATALYST_VERSION = 'alpha'

const route = useRoute()

const sideNavItems: UiSideNavGroup[] = [
  {
    label: 'FOUNDATIONS',
    items: [
      {
        label: 'COLOR',
        to: { name: 'design-foundations-color' },
      },
      {
        label: 'TYPOGRAPHY',
        to: { name: 'design-foundations-typography' },
      },
    ],
  },
  {
    label: 'COMPONENTS',
    items: [],
  },
]
</script>

<template>
  <div class="flex flex-col gap-8 py-4">
    <section class="flex flex-col items-start">
      <SectionHeader as="h2" class="col-span-full" text="ds::DOCS" />
      <div class="grid w-full grid-cols-12 justify-between">
        <div
          class="col-span-full mb-2 flex flex-col sm:col-span-6 md:row-span-2"
        >
          <h3
            class="text-center font-display text-5xl text-primary-strong
              sm:text-left md:text-6xl lg:text-7xl"
          >
            DESIGN
          </h3>
          <div
            class="mt-2 flex flex-col gap-1 text-center font-sans text-sm
              text-contrast sm:text-left md:mt-auto md:text-base lg:text-xl"
          >
            <p>Tokens, components and patterns behind seanfree.dev.</p>
            <p>Inspired by Neo-Brutalism and Acid Graphics.</p>
          </div>
        </div>

        <div
          class="col-span-full mt-4 flex flex-col sm:col-span-6 sm:mt-0
            sm:justify-self-end"
        >
          <div
            class="flex justify-center px-1 py-4 hazard-tape-primary-strong
              md:p-4"
          >
            <span
              class="inline-flex items-center justify-center gap-1 bg-ground
                px-1 py-2 font-mono text-xs whitespace-nowrap
                text-primary-strong md:gap-2 md:p-2"
            >
              <IconDevelopment />
              WORK IN PROGRESS
            </span>
          </div>
          <p
            class="text-center font-wildcard text-3xl text-contrast
              sm:text-right md:text-4xl"
          >
            DS_CATALYST-{{ CATALYST_VERSION }}
          </p>
        </div>

        <div
          class="col-span-full mt-4 mb-2 flex flex-wrap items-center
            justify-center gap-2 sm:justify-end md:col-span-6 md:mt-0 md:gap-4
            md:self-end"
        >
          <h4
            class="basis-full text-center font-mono text-xs text-contrast
              sm:basis-auto"
          >
            COMING SOON:
          </h4>
          <p
            class="mb-0 inline-flex items-center gap-2 border-2 border-dashed
              border-secondary-strong px-3 py-2 font-mono text-xs font-bold
              whitespace-nowrap"
          >
            <IconFigma />
            FIGMA UI KIT
          </p>
          <p
            class="mb-0 inline-flex items-center gap-2 border-2 border-dashed
              border-secondary-strong px-3 py-2 font-mono text-xs font-bold
              whitespace-nowrap"
          >
            <IconNpm />
            NPM PACKAGE(S)
          </p>
        </div>
      </div>
      <div
        class="h-2 w-full hazard-tape-secondary-strong md:h-4"
        aria-hidden="true"
      />
    </section>

    <section class="grid grid-cols-12 gap-8">
      <SectionHeader
        as="h2"
        class="sr-only col-span-full"
        text="DOCS"
        aria-hidden="true"
      />
      <SideNav
        as="RouterLink"
        class="col-span-2"
        :items="sideNavItems"
        color="primary"
      />
      <RouterView v-slot="{ Component }">
        <component :is="Component" :key="route.name" class="col-span-10" />
      </RouterView>
    </section>
  </div>
</template>

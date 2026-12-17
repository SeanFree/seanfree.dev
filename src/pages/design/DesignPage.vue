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
        to: '#color',
      },
      {
        label: 'TYPOGRAPHY',
        to: '#typography',
      },
      {
        label: 'ICONOGRAPHY',
        to: '#iconography',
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
  <div class="py-4 flex flex-col gap-8">
    <section class="flex flex-col items-start">
      <SectionHeader as="h2" class="col-span-full" index="0" text="ds::DOCS" />
      <div class="grid grid-cols-12 justify-between w-full">
        <h3
          class="flex flex-col col-span-6 md:row-span-2 font-display
            text-primary-strong mb-2"
        >
          <span class="text-xl md:text-5xl lg:text-7xl">CATALYST</span>
          <span class="text-xl md:text-5xl lg:text-7xl">DESIGN</span>
          <span class="text-xl md:text-5xl lg:text-7xl">SYSTEM</span>
          <span class="text-contrast font-sans text-xs md:text-base lg:text-xl">
            A modern design system inspired by Neo-Brutalism and Acid Graphics.
          </span>
        </h3>

        <div class="flex flex-col items-end col-span-6">
          <div class="flex flex-col">
            <div class="flex justify-center hazard-tape-primary-strong px-1 py-4 md:p-4">
              <span
                class="inline-flex gap-1 md:gap-2 px-1 py-2 md:p-2 items-center
                  justify-center bg-ground font-mono text-primary-strong text-xs
                  whitespace-nowrap"
              >
                <IconDevelopment />
                WORK IN PROGRESS
              </span>
            </div>
            <p class="font-wildcard text-contrast text-right text-3xl md:text-4xl">
              DS_CATALYST-{{ CATALYST_VERSION }}
            </p>
          </div>
        </div>

        <div
          class="col-span-full md:col-span-6 md:self-end flex flex-wrap
            items-center justify-center md:justify-end gap-2 md:gap-4 mb-2"
        >
          <h4 class="font-mono text-contrast text-xs">COMING SOON:</h4>
          <p
            class="font-mono border border-primary-strong border-dashed px-3
              py-2 inline-flex gap-2 text-xs items-center font-bold"
          >
            <IconFigma />
            FIGMA UI KIT
          </p>
          <p
            class="font-mono border border-primary-strong border-dashed px-3
              py-2 inline-flex gap-2 text-xs items-center font-bold"
          >
            <IconNpm />
            NPM PACKAGE(S)
          </p>
        </div>
      </div>
      <div
        class="h-2 md:h-4 hazard-tape-secondary-strong w-full"
        aria-hidden="true"
      />
    </section>

    <section class="grid grid-cols-12 gap-8">
      <SectionHeader
        as="h2"
        class="col-span-full sr-only"
        index="1"
        text="DOCS"
        aria-hidden="true"
      />
      <SideNav class="col-span-2" :items="sideNavItems" color="primary" />
      <RouterView v-slot="{ Component }">
        <component :is="Component" :key="route.name" class="col-span-10" />
      </RouterView>
    </section>
  </div>
</template>

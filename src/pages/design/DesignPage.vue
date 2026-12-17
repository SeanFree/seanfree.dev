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
  <div class="flex flex-col gap-8 py-4">
    <section class="flex flex-col items-start">
      <SectionHeader as="h2" class="col-span-full" index="0" text="ds::DOCS" />
      <div class="grid w-full grid-cols-12 justify-between">
        <h3
          class="col-span-6 mb-2 flex flex-col font-display text-primary-strong
            md:row-span-2"
        >
          <span class="text-xl md:text-5xl lg:text-7xl">CATALYST</span>
          <span class="text-xl md:text-5xl lg:text-7xl">DESIGN</span>
          <span class="text-xl md:text-5xl lg:text-7xl">SYSTEM</span>
          <span class="font-sans text-xs text-contrast md:text-base lg:text-xl">
            A modern design system inspired by Neo-Brutalism and Acid Graphics.
          </span>
        </h3>

        <div class="col-span-6 flex flex-col items-end">
          <div class="flex flex-col">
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
              class="text-right font-wildcard text-3xl text-contrast
                md:text-4xl"
            >
              DS_CATALYST-{{ CATALYST_VERSION }}
            </p>
          </div>
        </div>

        <div
          class="col-span-full mb-2 flex flex-wrap items-center justify-center
            gap-2 md:col-span-6 md:justify-end md:gap-4 md:self-end"
        >
          <h4 class="font-mono text-xs text-contrast">COMING SOON:</h4>
          <p
            class="inline-flex items-center gap-2 border border-dashed
              border-primary-strong px-3 py-2 font-mono text-xs font-bold"
          >
            <IconFigma />
            FIGMA UI KIT
          </p>
          <p
            class="inline-flex items-center gap-2 border border-dashed
              border-primary-strong px-3 py-2 font-mono text-xs font-bold"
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

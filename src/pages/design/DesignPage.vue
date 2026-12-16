<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
import SideNav from '@/components/ui/SideNav/SideNav.vue'
import IconDevelopment from '~icons/carbon/development'
import IconFigma from '~icons/carbon/logo-figma'
import IconNpm from '~icons/carbon/logo-npm'
import FoundationsColor from './docs/foundations/Color.vue'
import { hazardTape, textColor } from '@/styles/color/utilities.css'

import type { UiSideNavGroup } from '@/types'

// this is just a placeholder until the design system is published
const CATALYST_VERSION = 'alpha'

const sideNavItems: UiSideNavGroup[] = [
  {
    index: 'A',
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
    index: 'B',
    label: 'COMPONENTS',
    items: [],
  },
]
</script>

<template>
  <div class="py-4 flex flex-col gap-8">
    <section class="grid grid-cols-3">
      <SectionHeader as="h2" class="col-span-full" index="0" text="ds::DOCS" />
      <div class="flex flex-col col-span-2">
        <h3 class="text-primary-strong font-display text-7xl">
          CATALYST DESIGN SYSTEM
        </h3>
        <p class="text-xlt" :class="textColor.contrast">
          A modern design system inspired by Neo-Brutalism and Acid Graphics.
        </p>
      </div>
      <div class="flex flex-col col-span-1 items-end justify-end">
        <div class="flex flex-col mb-2">
          <div
            class="flex justify-center p-4"
            :class="hazardTape['primary-strong']"
          >
            <span
              class="inline-flex gap-2 p-2 items-center justify-center bg-ground
                font-mono text-primary-strong text-xs"
            >
              <IconDevelopment />
              WORK IN PROGRESS
            </span>
          </div>
          <p
            class="col-span-1 font-wildcard text-right text-4xl"
            :class="textColor.contrast"
          >
            DS_CATALYST-{{ CATALYST_VERSION }}
          </p>
        </div>
        <div class="flex items-center gap-4">
          <h4 class="font-mono text-xs" :class="textColor.contrast">
            COMING SOON:
          </h4>
          <p
            class="font-mono border border-primary-strong border-dashed p-3 py-2
              inline-flex gap-2 text-xs items-center font-bold"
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
        class="h-4 col-span-3 mt-4 col-span-full"
        :class="hazardTape['secondary-strong']"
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
      <div class="flex flex-col gap-4 col-span-10">
        <FoundationsColor id="color" />
      </div>
    </section>
  </div>
</template>

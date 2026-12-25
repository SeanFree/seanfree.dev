<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import Link from '@/components/ui/Link/Link.vue'
import { specimenRoutes } from '@/router/index.ts'

import PageNav, {
  type PageNavGroup,
  type PageNavItem,
} from './components/PageNav.vue'

// this is just a placeholder until the design system is published
const CATALYST_VERSION = 'alpha'

const builtWith = [
  { label: 'REKA UI', url: 'https://reka-ui.com' },
  { label: 'TAILWIND CSS v4', url: 'https://tailwindcss.com' },
  { label: 'TAILWIND VARIANTS', url: 'https://www.tailwind-variants.org' },
]

const componentItems: PageNavItem[] = specimenRoutes.map(
  ({ meta, name }) =>
    ({
      label: meta!.label,
      to: { name },
    }) as PageNavItem,
)

const sideNavItems: PageNavGroup[] = [
  {
    items: [
      {
        label: 'COLOR',
        to: { name: 'design-foundations-color' },
      },
      {
        label: 'TYPOGRAPHY',
        to: { name: 'design-foundations-typography' },
      },
      {
        label: 'PATTERNS',
        to: { name: 'design-foundations-patterns' },
      },
      {
        label: 'STATES',
        to: { name: 'design-foundations-states' },
      },
      {
        label: 'MOTION & LAYERS',
        to: { name: 'design-foundations-motion-layers' },
      },
    ],
    label: 'FOUNDATIONS',
  },
  {
    items: componentItems,
    label: 'COMPONENTS',
  },
]
</script>

<template>
  <div class="flex flex-col py-2 lg:gap-4 lg:py-4">
    <section class="flex flex-col items-start">
      <SectionHeader as="h2" class="col-span-full" text="ds::DOCS" />
      <div class="grid w-full grid-cols-12 justify-between pb-2">
        <div
          class="col-span-full mb-2 flex flex-col sm:col-span-6 sm:row-span-2"
        >
          <h3 class="text-center display-md text-primary sm:text-left">
            DESIGN
          </h3>
          <div
            class="mt-2 flex flex-col gap-1 text-center font-sans body-md
              text-contrast sm:text-left md:mt-auto lg:text-xl"
          >
            <p>Tokens, components and patterns behind seanfree.dev.</p>
            <p>Inspired by Neo-Brutalism and Acid Graphics.</p>
          </div>
          <div
            class="mt-3 flex flex-wrap items-center justify-center gap-2
              sm:justify-start lg:gap-4"
          >
            <h4
              class="basis-full text-center font-mono text-xs text-contrast
                sm:basis-auto sm:text-left"
            >
              BUILT WITH:
            </h4>
            <Link
              v-for="{ label, url } in builtWith"
              :key="label"
              end-icon="arrowUpRight"
              rel="noopener noreferrer"
              size="sm"
              target="_blank"
              :to="url"
              variant="outline"
            >
              {{ label }}
            </Link>
          </div>
        </div>

        <div
          class="col-span-full mt-2 flex flex-col sm:col-span-6 sm:mt-0
            sm:justify-self-end"
        >
          <div
            class="mx-auto flex justify-center p-2 hazard-tape-primary-strong
              md:p-4"
          >
            <span
              class="inline-flex items-center justify-center gap-1 bg-ground p-2
                font-mono text-xs whitespace-nowrap text-primary md:gap-2
                md:p-2"
            >
              <Icon name="terminalRectangle" size="lg" />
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
          class="col-span-full my-2 flex flex-wrap items-center justify-center
            gap-2 sm:col-span-6 sm:justify-end sm:self-end md:mt-0 lg:gap-4"
        >
          <h4
            class="basis-full text-center font-mono text-xs text-contrast
              sm:basis-auto"
          >
            COMING SOON:
          </h4>
          <p
            class="mb-0 inline-flex cursor-help items-center gap-2 px-3 py-2
              font-mono text-xs font-bold whitespace-nowrap outline-2
              -outline-offset-2 outline-secondary-strong outline-dashed"
          >
            <Icon name="figma" size="sm" />
            FIGMA UI KIT
          </p>
          <p
            class="mb-0 inline-flex cursor-help items-center gap-2 px-3 py-2
              font-mono text-xs font-bold whitespace-nowrap outline-2
              -outline-offset-2 outline-secondary-strong outline-dashed"
          >
            <Icon name="npm" size="sm" />
            NPM PACKAGE(S)
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        class="h-2 w-full hazard-tape-secondary-strong md:h-4"
      />
    </section>

    <section
      class="grid grid-cols-1 gap-2 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8"
    >
      <SectionHeader aria-hidden="true" as="h2" class="sr-only" text="DOCS" />
      <PageNav
        as="RouterLink"
        class="sticky top-0 z-sticky self-start bg-ground lg:top-4 lg:block"
        color="primary"
        :items="sideNavItems"
      />
      <RouterView />
    </section>
  </div>
</template>

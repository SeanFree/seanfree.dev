<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'
import PageNav, {
  type PageNavGroup,
  type PageNavItem,
} from './components/PageNav.vue'
import { useRoute } from 'vue-router'
import Icon from '@/components/ui/Icon/Icon.vue'
import { specimenRoutes } from '@/router/index.ts'

// this is just a placeholder until the design system is published
const CATALYST_VERSION = 'alpha'

const route = useRoute()

const componentItems: PageNavItem[] = specimenRoutes.map(
  ({ name, meta }) =>
    ({
      label: meta!.label,
      to: { name },
    }) as PageNavItem,
)

const sideNavItems: PageNavGroup[] = [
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
    items: componentItems,
  },
]
</script>

<template>
  <div class="flex flex-col gap-4 py-2 lg:gap-8 lg:py-4">
    <section class="flex flex-col items-start">
      <SectionHeader as="h2" class="col-span-full" text="ds::DOCS" />
      <div class="grid w-full grid-cols-12 justify-between pb-2">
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
          class="col-span-full mt-2 flex flex-col sm:col-span-6 sm:mt-0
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
            gap-2 sm:justify-end md:col-span-6 md:mt-0 md:gap-4 md:self-end"
        >
          <h4
            class="basis-full text-center font-mono text-xs text-contrast
              sm:basis-auto"
          >
            COMING SOON:
          </h4>
          <p
            class="mb-0 inline-flex cursor-help items-center gap-2 border-2
              border-dashed border-secondary-strong px-3 py-2 font-mono text-xs
              font-bold whitespace-nowrap"
          >
            <Icon name="figma" />
            FIGMA UI KIT
          </p>
          <p
            class="mb-0 inline-flex cursor-help items-center gap-2 border-2
              border-dashed border-secondary-strong px-3 py-2 font-mono text-xs
              font-bold whitespace-nowrap"
          >
            <Icon name="npm" />
            NPM PACKAGE(S)
          </p>
        </div>
      </div>
      <div
        class="h-2 w-full hazard-tape-secondary-strong md:h-4"
        aria-hidden="true"
      />
    </section>

    <section
      class="grid grid-cols-1 gap-2 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8"
    >
      <SectionHeader as="h2" class="sr-only" text="DOCS" aria-hidden="true" />
      <PageNav
        as="RouterLink"
        class="sticky top-0 z-10 self-start bg-ground lg:top-4 lg:block"
        :items="sideNavItems"
        color="primary"
      />
      <RouterView v-slot="{ Component }">
        <component :is="Component" :key="route.name" />
      </RouterView>
    </section>
  </div>
</template>

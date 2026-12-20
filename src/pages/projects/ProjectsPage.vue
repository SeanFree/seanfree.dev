<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'
import Icon from '@/components/ui/Icon/Icon.vue'

import CubeAnimation from './components/CubeAnimation.vue'
import FeaturedProject from './components/FeaturedProject.vue'
import ProjectsList from './components/ProjectsList.vue'
import { featuredProject, projects } from './projects.ts'
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <section class="flex flex-col items-start gap-4">
      <SectionHeader as="h2" class="mb-0!" text="prj::HEADER" />
      <div
        class="flex w-full flex-col items-center justify-between gap-2 md:gap-4
          lg:flex-row lg:items-start"
      >
        <div class="flex flex-col self-stretch text-center lg:text-left">
          <h3
            class="col-span-8 font-display text-3xl text-primary-strong
              sm:text-5xl md:text-7xl"
          >
            PROJECTS
          </h3>
          <p class="text-base text-contrast sm:text-lg md:text-xl">
            A collection of personal projects and creative coding experiments.
          </p>
        </div>
        <CubeAnimation class="shrink" />
      </div>
      <div
        class="h-2 w-full hazard-tape-secondary-strong md:h-4"
        aria-hidden="true"
      />
    </section>
    <section class="flex flex-col gap-2 md:gap-4">
      <SectionHeader as="h2" text="prj::FEATURED">
        <template #end>
          <Icon name="star" class="text-primary-strong" />
        </template>
      </SectionHeader>
      <FeaturedProject :project="featuredProject" />
    </section>
    <section class="flex flex-col gap-2 md:gap-4">
      <SectionHeader as="h2" text="prj::OTHER" />
      <ProjectsList :projects />
    </section>
  </div>
</template>

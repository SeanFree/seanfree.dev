<script setup lang="ts">
import { defineAsyncComponent, type AsyncComponentLoader } from 'vue'

import { rand } from '@/animation/utils.ts'
import SectionHeader from '@/components/app/SectionHeader.vue'
import Icon from '@/components/ui/Icon/Icon.vue'

import CaseFileDialog from './components/CaseFileDialog.vue'
import FeaturedProject from './components/FeaturedProject.vue'
import ProjectsList from './components/ProjectsList.vue'
import { featuredProject, projects } from './projects.ts'

const demos: AsyncComponentLoader[] = [
  () => import('./components/AnomalyAnimation.vue'),
  () => import('./components/CubeAnimation.vue'),
  () => import('./components/ParticleGridAnimation.vue'),
  () => import('./components/PipelineAnimation.vue'),
]

const selectedDemo = defineAsyncComponent(
  demos[Math.floor(rand(demos.length))]!,
)
</script>

<template>
  <div class="flex flex-col py-2 lg:gap-4 lg:py-4">
    <section class="flex flex-col items-start gap-4">
      <SectionHeader as="h2" class="mb-0!" text="prj::HEADER">
        <template #end>
          <CaseFileDialog />
        </template>
      </SectionHeader>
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
        <component :is="selectedDemo" class="shrink" />
      </div>
      <div
        aria-hidden="true"
        class="h-2 w-full hazard-tape-secondary-strong md:h-4"
      />
    </section>
    <section class="flex flex-col gap-2 md:gap-4">
      <SectionHeader as="h2" text="prj::FEATURED">
        <template #end>
          <Icon class="text-primary-strong" name="asterisk" />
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

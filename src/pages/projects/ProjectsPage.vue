<script setup lang="ts">
import { defineAsyncComponent, type AsyncComponentLoader } from 'vue'
import { useRouter } from 'vue-router'

import { rand } from '@/animation/utils.ts'
import SectionHeader from '@/components/app/SectionHeader.vue'
import Button from '@/components/ui/Button/Button.vue'
import Icon from '@/components/ui/Icon/Icon.vue'

import FeaturedProject from './components/FeaturedProject.vue'
import ProjectsList from './components/ProjectsList.vue'
import { featuredProject, projects } from './projects.ts'

const router = useRouter()

const demos: AsyncComponentLoader[] = [
  () => import('./components/CubeAnimation.vue'),
  () => import('./components/ParticleGridAnimation.vue'),
  () => import('./components/PipelineAnimation.vue'),
]

const selectedDemo = defineAsyncComponent(
  demos[Math.floor(rand(demos.length))]!,
)
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <section class="relative flex flex-col items-start gap-4">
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
        <component :is="selectedDemo" class="shrink" />
        <Button
          aria-label="Open [redacted] case file"
          class="absolute bottom-6 left-2 opacity-35 hover:opacity-100"
          color="danger"
          start-icon="cat"
          variant="ghost"
          @click="router.push({ name: 'case-file' })"
        />
      </div>
      <div
        aria-hidden="true"
        class="h-2 w-full hazard-tape-secondary-strong md:h-4"
      />
    </section>
    <section class="flex flex-col gap-2 md:gap-4">
      <SectionHeader as="h2" text="prj::FEATURED">
        <template #end>
          <Icon class="text-primary-strong" name="star" />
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

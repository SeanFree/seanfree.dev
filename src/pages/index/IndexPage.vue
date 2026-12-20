<script setup lang="ts">
import { markRaw, type Component } from 'vue'

import { rand } from '@/animation/utils.ts'
import DemoFigure from '@/components/app/DemoFigure.vue'
import SectionHeader from '@/components/app/SectionHeader.vue'
import JuliaFractalShader from '@/components/JuliaFractalShader.vue'
import MandelbrotFractalShader from '@/components/MandelbrotFractalShader.vue'
import SimplexShader from '@/components/SimplexShader.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import VoronoiShader from '@/components/VoronoiShader.vue'

import FeaturedProject from '../projects/components/FeaturedProject.vue'
import { featuredProject } from '../projects/projects.ts'
import AppSpecs from './components/AppSpecs.vue'
import StatusCard from './components/StatusCard.vue'

const shaders: {
  component: Component
  title: string
}[] = [
  {
    component: markRaw(SimplexShader),
    title: 'SIMPLEX',
  },
  {
    component: markRaw(JuliaFractalShader),
    title: 'JULIA',
  },
  {
    component: markRaw(MandelbrotFractalShader),
    title: 'MANDELBROT',
  },
  {
    component: markRaw(VoronoiShader),
    title: 'VORONOI',
  },
]

const shaderIndex1 = Math.floor(rand(shaders.length))
let shaderIndex2 = Math.floor(rand(shaders.length - 1))

if (shaderIndex2 === shaderIndex1) shaderIndex2++

const shader1 = shaders[shaderIndex1]
const shader2 = shaders[shaderIndex2]
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <section class="flex flex-col items-start">
      <SectionHeader as="h2" class="col-span-full" text="dev::IDENT" />
      <div class="mb-2 grid w-full grid-cols-12 justify-between">
        <h3
          class="col-span-6 mb-2 flex flex-col font-display text-primary-strong
            md:row-span-2"
        >
          <span class="text-4xl/9.75 md:text-[4rem]/15 lg:text-7xl">SEAN</span>
          <span class="text-4xl/9.75 md:text-[4rem]/15 lg:text-7xl">ALEX</span>
          <span class="text-4xl/9.75 md:text-[4rem]/15 lg:text-7xl">FREE</span>
          <span
            class="font-mono text-xs whitespace-nowrap text-contrast
              md:text-[1.35rem] lg:text-2xl"
          >
            [SENIOR SOFTWARE ENGINEER]
          </span>
        </h3>

        <div class="col-span-6 flex flex-col items-end">
          <img
            alt="Portrait of Sean Free"
            class="size-24 grayscale-100 md:size-32"
            src="/sean-free-photo.png"
          />
          <p
            class="w-full text-right font-wildcard text-4xl text-contrast
              md:text-5xl"
          >
            SXF-2026
          </p>
        </div>

        <p
          class="col-span-full text-center font-sans text-sm text-contrast
            md:col-span-6 md:max-w-110 md:self-end md:justify-self-end
            md:text-right md:text-base lg:text-lg"
        >
          Front-end focused fullstack engineer with 10 years of experience
          building web applications.
        </p>
      </div>
      <div
        aria-hidden="true"
        class="h-2 w-full hazard-tape-secondary-strong md:h-4"
      />
    </section>
    <section class="grid grid-cols-12 gap-4 lg:grid-rows-[auto_1fr_auto]">
      <SectionHeader
        as="h2"
        class="col-span-12 lg:col-span-9 lg:row-start-1"
        text="dev::SAMPLES"
      >
        <template #end>
          <Icon class="text-primary-strong" name="star" />
        </template>
      </SectionHeader>
      <DemoFigure
        class="col-span-12 min-h-96 md:col-span-6 lg:col-span-3 lg:row-span-2
          lg:row-start-2"
        tag="WebGL"
        :title="shader1!.title"
      >
        <component :is="shader1!.component" class="min-h-0 flex-1" />
      </DemoFigure>
      <DemoFigure
        class="col-span-12 min-h-96 md:col-span-6 lg:col-span-6 lg:row-span-2
          lg:row-start-2"
        tag="WebGL"
        :title="shader2!.title"
      >
        <component :is="shader2!.component" class="min-h-0 flex-1" />
      </DemoFigure>
      <StatusCard
        class="col-span-12 md:col-span-6 lg:col-span-3 lg:col-start-10
          lg:row-span-2 lg:row-start-1"
      />
      <AppSpecs
        class="col-span-12 md:col-span-6 lg:col-span-3 lg:col-start-10
          lg:row-start-3"
      />
    </section>
    <section class="flex flex-col gap-4">
      <SectionHeader as="h2" text="dev::FEATURED" />
      <FeaturedProject :project="featuredProject" />
    </section>
  </div>
</template>

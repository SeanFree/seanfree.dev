<script setup lang="ts">
import SimplexShader from '@/components/SimplexShader.vue'
import VoronoiShader from '@/components/VoronoiShader.vue'
import ShaderFigure from '@/components/ShaderFigure.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import AppSpecs from './components/AppSpecs.vue'
import StatusCard from './components/StatusCard.vue'
import { hazardTape, textColor } from '@/styles/color/utilities.css.ts'
</script>

<template>
  <div class="py-4 flex flex-col gap-4">
    <section class="grid grid-cols-3 grid-rows-auto items-start">
      <SectionHeader
        as="h2"
        class="col-span-full"
        index="0"
        text="dev::IDENT"
      />
      <div class="inline-flex flex-col col-span-1">
        <h3 class="font-display text-primary-strong inline-flex flex-col">
          <span class="text-7xl">SEAN</span>
          <span class="text-7xl">ALEX</span>
          <span class="text-7xl">FREE</span>
          <span class="font-mono text-2xl" :class="textColor.contrast">
            [SENIOR SOFTWARE ENGINEER]
          </span>
        </h3>
      </div>
      <div class="flex flex-col col-span-2 h-full gap-4">
        <p class="font-sans text-xl text-right w-full">
          Front-end focused fullstack engineer with 10 years of experience
          building web applications.
        </p>

        <div class="flex flex-col self-end mt-auto">
          <img src="/sean-free-photo.png" class="size-24 grayscale-100" />
          <p
            class="text-4xl text-center font-wildcard w-full text-right"
            :class="textColor.contrast"
          >
            SXF-2026
          </p>
        </div>
      </div>
      <div
        class="h-4 col-span-3 mt-4"
        :class="hazardTape['secondary-strong']"
        aria-hidden="true"
      />
    </section>
    <section class="grid grid-cols-12 gap-4">
      <div class="grid grid-cols-9 grid-rows-[auto_1fr] col-span-9 gap-4">
        <SectionHeader
          index="1"
          as="h2"
          class="col-span-full"
          text="dev::SAMPLES"
        />
        <ShaderFigure class="col-span-3" index="0" title="SIMPLEX">
          <SimplexShader class="min-h-0 flex-1" />
        </ShaderFigure>
        <ShaderFigure class="col-span-6" index="1" title="VORONOI">
          <VoronoiShader class="min-h-0 flex-1" />
        </ShaderFigure>
      </div>
      <div class="grid grid-rows-auto col-span-3 h-full gap-4">
        <StatusCard />
        <AppSpecs />
      </div>
    </section>
    <section class="flex gap-4">
      <SectionHeader index="4" text="dev::FEATURED" as="h2" />
    </section>
  </div>
</template>

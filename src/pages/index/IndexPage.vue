<script setup lang="ts">
import SimplexShader from '@/components/SimplexShader.vue'
import VoronoiShader from '@/components/VoronoiShader.vue'
import ShaderFigure from '@/components/ShaderFigure.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import AppSpecs from './components/AppSpecs.vue'
import StatusCard from './components/StatusCard.vue'
</script>

<template>
  <div class="py-4 flex flex-col gap-4">
    <section class="flex flex-col items-start">
      <SectionHeader
        as="h2"
        class="col-span-full"
        index="0"
        text="dev::IDENT"
      />
      <div class="grid grid-cols-12 justify-between w-full">
        <h3
          class="flex flex-col col-span-6 md:row-span-2 font-display
            text-primary-strong mb-2"
        >
          <span class="text-4xl/9.75 md:text-[4rem]/15 lg:text-7xl">SEAN</span>
          <span class="text-4xl/9.75 md:text-[4rem]/15 lg:text-7xl">ALEX</span>
          <span class="text-4xl/9.75 md:text-[4rem]/15 lg:text-7xl">FREE</span>
          <span
            class="text-contrast font-mono text-xs md:text-[1.35rem] lg:text-2xl
              whitespace-nowrap"
          >
            [SENIOR SOFTWARE ENGINEER]
          </span>
        </h3>

        <div class="flex flex-col items-end col-span-6">
          <img
            src="/sean-free-photo.png"
            class="size-24 md:size-32 grayscale-100"
          />
          <p
            class="text-contrast text-4xl md:text-5xl text-center font-wildcard
              w-full text-right"
          >
            SXF-2026
          </p>
        </div>

        <p
          class="col-span-full md:col-span-6 md:self-end font-sans text-sm
            md:text-base lg:text-lg text-center md:text-right"
        >
          Front-end focused fullstack engineer with 10 years of experience
          building web applications.
        </p>
      </div>
      <div
        class="h-2 md:h-4 hazard-tape-secondary-strong w-full"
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

<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'
import DitheredPhoto from '@/components/DitheredPhoto.vue'
import Icon from '@/components/ui/Icon/Icon.vue'

import BookingPhotos from './components/BookingPhotos.vue'
import ChargesCard from './components/ChargesCard.vue'
import ProfileCard from './components/ProfileCard.vue'
import ThreatAssessmentCard from './components/ThreatAssessmentCard.vue'

const caseFilePhotos = [
  {
    src: '/images/baxter/baxter-backpack.webp',
    title: 'Attempting to evade capture',
  },
  {
    src: '/images/baxter/baxter-couch.webp',
    title: 'Napping after zoomies (belligerent)',
  },
  {
    src: '/images/baxter/baxter-countertop.webp',
    title: 'Caught on countertop (loaf disguise)',
  },
  {
    src: '/images/baxter/baxter-portrait-1.webp',
    title: 'Mugshot (shows no remorse)',
  },
  {
    src: '/images/baxter/baxter-portrait-2.webp',
    title: 'Refusing to answer questions',
  },
  {
    src: '/images/baxter/baxter-portrait-3.webp',
    title: 'Extortion (demanding chicken)',
  },
]
</script>

<template>
  <section class="relative grid grid-cols-12 gap-4 py-4">
    <div
      class="relative col-span-12 flex justify-center p-2 hazard-tape-danger"
    >
      <span
        class="flex items-center gap-2 bg-ground p-2 font-mono text-sm
          text-danger"
      >
        <Icon name="warning" size="sm" />
        CLASSIFIED // AUTHORIZED PERSONNEL ONLY
        <Icon name="warning" size="sm" />
      </span>
    </div>
    <div class="relative col-span-12 flex flex-col gap-2 md:col-span-8">
      <SectionHeader
        as="h2"
        class="mb-4"
        text="case_file::VOID"
        variant="comment"
      >
        <template #end>
          <Icon class="text-danger" name="cat" />
        </template>
      </SectionHeader>
      <p class="mb-0 font-mono text-contrast">CASE_SXF-0001</p>
      <p class="flex flex-col gap-2 font-display text-contrast">
        <span class="text-5xl lg:text-6xl xl:text-7xl">BAXTER</span>
        <span class="text-2xl lg:text-3xl xl:text-4xl">A.K.A. "THE VOID"</span>
      </p>
      <p
        class="self-start border-4 border-danger p-2 font-display text-4xl
          whitespace-nowrap text-danger outline-4 outline-offset-2
          outline-danger md:text-5xl lg:text-6xl xl:text-7xl"
      >
        AT LARGE
      </p>
    </div>
    <ThreatAssessmentCard
      class="col-span-12 max-w-120 md:col-span-4 md:justify-self-end"
    />
  </section>
  <section class="mb-2 grid grid-cols-12 gap-2 md:mb-4 md:gap-4">
    <ProfileCard class="col-span-12 lg:col-span-4" />
    <BookingPhotos class="col-span-12 lg:col-span-8" />
  </section>
  <ChargesCard class="col-span-12 mb-2 md:mb-4" />
  <section class="grid grid-cols-12 gap-2 md:gap-4">
    <SectionHeader
      as="h2"
      class="col-span-12 mb-4"
      text="case_file::PHOTOS"
      variant="comment"
    >
      <template #end>
        <Icon class="text-danger" name="cat" />
      </template>
    </SectionHeader>
    <DitheredPhoto
      v-for="{ title, src } in caseFilePhotos"
      :key="src"
      class="col-span-12 aspect-3/4 md:col-span-6 lg:col-span-4"
      :src
      :title
      variant="outline"
    />
  </section>
  <div
    class="relative col-span-12 mt-4 mb-8 flex justify-center p-2
      hazard-tape-danger"
  >
    <span
      class="flex items-center gap-2 bg-ground p-2 font-mono text-sm
        text-danger"
    >
      <Icon name="warning" size="sm" />
      END OF FILE // DO NOT DISTRIBUTE
      <Icon name="warning" size="sm" />
    </span>
  </div>
</template>

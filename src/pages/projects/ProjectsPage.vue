<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
import CubeAnimation from './components/CubeAnimation.vue'
import fractoidPreviewEq from '/fractoid/fractoid-eq.webp?url'
import fractoidPreviewControls from '/fractoid/fractoid-controls.webp?url'
import fractoidPreviewPlaylist from '/fractoid/fractoid-playlist.webp?url'
import Icon from '@/components/ui/Icon/Icon.vue'
import FeaturedProject from './components/FeaturedProject.vue'
import ProjectsList from './components/ProjectsList.vue'
import type { ProjectItem } from './components/ProjectsList.vue'

const featuredProject: ProjectItem = {
  title: 'Fractoid',
  status: 'LIVE',
  url: 'https://fractoid.dev',
  sourceUrl: 'https://github.com/seanfree/fractoid',
  description:
    'An audio-reactive fractal visualizer with customizeable visuals and a 12-band graphic equalizer. Built with Vue, Reka UI, WebAudio API and WebGL/GLSL.',
  logo: 'fractoid',
  previewImages: [
    {
      url: fractoidPreviewPlaylist,
      altText: '',
    },
    {
      url: fractoidPreviewControls,
      altText: '',
    },
    {
      url: fractoidPreviewEq,
      altText: '',
    },
  ],
  tags: ['Vue', 'TypeScript', 'WebGL', 'GLSL', 'R2'],
  startYear: 2023,
}

const projects: ProjectItem[] = [
  {
    title: 'Tabber.io',
    status: 'DESIGN',
    description: `An online editor for guitar tablature and standard notation, with high-quality playback in the browser. It's designed with classical guitar in mind, showing notation and tab together. Scores save as .tabber (JSON) and export to ASCII tab, PDF, GPX and MusicXML.`,
    logo: 'tabber',
    tags: ['Nuxt', 'Vue', 'TypeScript', 'WebAudio API', 'R2', 'D1'],
    startYear: 2026,
  },
  {
    title: 'Waypoint',
    status: 'PLANNING',
    description:
      'A wearable waypoint finder on a Waveshare ESP32-S3 touch watch, with a compass and GPS that point an on-screen arrow at a saved target. Set waypoints by double-tap or over Bluetooth from a phone',
    tags: ['C++', 'ESP32', 'Embedded', 'Bluetooth'],
    startYear: 2026,
  },
  {
    title: 'Spheroid',
    status: 'DESIGN',
    url: 'https://codepen.io/seanfree/pen/BapdxVE',
    sourceUrl: 'https://github.com/SeanFree/musical-particles-v4',
    description:
      "An audio-reactive particle visualization built with Three.js and React. Originally built on codepen, I'm currently redesigning the app from the ground up and it will be deployed as a Cloudflare Worker.",
    tags: ['React', 'TypeScript', 'Three.js', 'GLSL', 'WebAudio API'],
    startYear: 2021,
  },
  {
    title: 'Classtab Dark Mode',
    status: 'LIVE',
    url: 'https://chromewebstore.google.com/detail/classtaborg-dark-mode/ekbhhepfdbfghbgpcfokaggmokndljoa',
    sourceUrl: 'https://github.com/seanfree/chrome-classtab-dark-mode',
    description:
      "A chrome extension that adds 4 dark mode themes to classtab.org. As a self-taught classical guitarist, I'm a long time user of classtab.org (around 24 years). Some facebook community members were requesting a dark mode for the site and I offered to develop a chrome extension.",
    logo: 'classtab',
    tags: ['JavaScript', 'Chrome API'],
    startYear: 2019,
  },
  {
    title: 'SeanFree.dev',
    status: 'LIVE',
    sourceUrl: 'https://github.com/seanfree/fractoid',
    description:
      'My website highlighting professional experience and personal projects.',
    logo: 'seanfree',
    tags: ['Vue', 'TypeScript', 'WebGL', 'GLSL'],
    startYear: 2019,
  },
]
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <section class="flex flex-col items-start gap-4">
      <SectionHeader as="h2" class="mb-0!" text="prj::HEADER" />
      <div
        class="flex w-full flex-col items-center justify-between gap-2 md:gap-4
          lg:flex-row lg:items-start"
      >
        <div class="flex flex-col text-center lg:text-left">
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
          <Icon name="asterisk" class="text-primary-strong" />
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

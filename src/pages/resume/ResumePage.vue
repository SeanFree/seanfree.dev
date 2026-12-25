<script setup lang="ts">
import SectionHeader from '@/components/app/SectionHeader.vue'

import ContactDialog from '../index/components/ContactDialog.vue'
import ContactCard from './components/ContactCard.vue'
import CvCard from './components/CvCard.vue'
import ExperienceList from './components/ExperienceList.vue'
import SkillsCard from './components/SkillsCard.vue'
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <section class="flex flex-col items-start">
      <SectionHeader as="h2" class="col-span-full" text="cv::INTRO" />
      <div
        class="flex w-full flex-col justify-between gap-2 pb-2 md:flex-row
          md:gap-4 md:pb-4"
      >
        <h3
          class="mb-2 flex flex-col items-center font-display
            text-primary-strong md:items-start"
        >
          <span class="text-[4rem]/15 lg:text-8xl">SEAN</span>
          <span class="text-[4rem]/15 lg:text-8xl">ALEX</span>
          <span class="text-[4rem]/15 lg:text-8xl">FREE</span>
          <span
            class="font-mono text-[1.25rem] tracking-wider whitespace-nowrap
              text-contrast lg:text-3xl"
          >
            [SENIOR SOFTWARE ENGINEER]
          </span>
        </h3>

        <CvCard class="w-full md:max-w-md md:self-end" />
      </div>
      <div
        aria-hidden="true"
        class="h-2 w-full hazard-tape-secondary-strong md:h-4"
      />
    </section>
    <section class="grid grid-cols-12 gap-2 md:gap-4">
      <h2 class="sr-only">RESUME/CV</h2>
      <div
        class="col-span-12 grid gap-2 md:grid-rows-[1fr_auto] md:gap-4
          lg:col-span-3 lg:grid-rows-none lg:content-start"
      >
        <ContactCard class="col-span-12 md:col-span-4 lg:col-span-12" />
        <div
          class="col-span-12 bg-primary-strong p-2 md:col-span-4 md:col-start-1
            md:row-start-2 md:p-4 lg:col-span-12"
        >
          <p class="text-center text-3xl md:text-left lg:text-4xl xl:text-4xl">
            <span class="font-display text-white dark:text-black">
              OPEN TO WORK
            </span>
          </p>
          <ContactDialog class="w-full" />
        </div>
        <SkillsCard
          class="col-span-12 md:col-span-8 md:row-span-2 md:row-start-1
            lg:col-span-12 lg:row-start-3 lg:[@media(min-height:56rem)]:sticky
            lg:[@media(min-height:56rem)]:top-4"
        />
      </div>
      <div class="col-span-12 flex flex-col gap-2 py-2 md:gap-4 lg:col-span-9">
        <div class="mb-2 flex flex-col gap-2 md:mb-4">
          <SectionHeader as="h2" class="col-span-full" text="cv::SUMMARY" />
          <p class="text-contrast">
            Frontend focused fullstack engineer with 10 years of experience
            building web applications in Vue, React, and TypeScript.
          </p>
          <p class="text-contrast">
            Diverse backend experience in multiple languages including Node.js,
            Python, Golang, Java, and C#.
          </p>
          <p class="text-contrast">
            Creative coding hobbyist building 2D and 3D animations to keep the
            web interesting.
          </p>
        </div>
        <div
          class="col-span-12 flex flex-col gap-2 md:gap-4 lg:col-span-9
            lg:col-start-2"
        >
          <SectionHeader as="h2" class="col-span-full" text="cv::EXPERIENCE" />
          <ExperienceList />
        </div>
      </div>
    </section>
  </div>
</template>

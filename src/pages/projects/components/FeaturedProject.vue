<script setup lang="ts">
import { computed } from 'vue'

import Icon from '@/components/ui/Icon/Icon.vue'
import Link from '@/components/ui/Link/Link.vue'

import type { ProjectItem } from '../projects.ts'

import { statusColor } from './utils.ts'

const { project } = defineProps<{
  project: ProjectItem
}>()

const figureLayout = [
  '',
  'lg:col-start-1 lg:row-start-2',
  'lg:col-start-2 lg:row-span-2 lg:row-start-1',
]

const listItemStyle =
  'flex justify-between border-b-2 border-dashed border-primary-strong py-2 md:pb-4'

const images = computed(() => (project.previewImages ?? []).slice(0, 3))
</script>

<template>
  <article
    class="relative flex flex-col gap-2 overflow-hidden border-2
      border-primary-strong bg-ground p-2 md:gap-4 md:p-4 lg:flex-row"
    :class="[
      'after:absolute after:right-0 after:bottom-0 after:size-14',
      'after:bg-linear-to-br after:from-transparent after:from-50%',
      'after:to-primary-strong after:to-50%',
    ]"
  >
    <div class="flex flex-col gap-2 md:gap-4 lg:order-2 lg:basis-2/3">
      <h3
        class="text-display flex items-center gap-2 heading-lg
          text-primary-strong md:heading-xl lg:heading-2xl"
      >
        <Icon
          v-if="project.logo"
          class="size-12 md:size-14 lg:size-16"
          :name="project.logo"
        />
        {{ project.title }}
      </h3>

      <p class="mb-0 text-lg text-contrast md:text-xl">
        {{ project.description }}
      </p>

      <dl class="flex flex-col gap-2 font-mono text-contrast">
        <div :class="listItemStyle">
          <dt>STATUS</dt>
          <dd class="flex items-center gap-2">
            <span
              aria-hidden="true"
              class="block size-2 animate-pulse"
              :class="statusColor[project.status]"
            />
            {{ project.status }}
          </dd>
        </div>

        <div :class="listItemStyle">
          <dt>BEGAN</dt>
          <dd>{{ project.startYear }}</dd>
        </div>

        <div :class="[listItemStyle, 'items-end gap-4']">
          <dt>TAGS</dt>
          <dd class="flex flex-wrap justify-end gap-2">
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="border-2 border-neutral bg-neutral-soft px-2 py-1 text-sm"
            >
              {{ tag }}
            </span>
          </dd>
        </div>
      </dl>

      <div class="mt-auto flex gap-2 *:flex-1 md:gap-4 md:*:flex-none">
        <Link
          v-if="project.url"
          end-icon="arrowUpRight"
          rel="noopener noreferrer"
          target="_blank"
          :to="project.url"
          variant="solid"
        >
          Visit Live
        </Link>
        <Link
          v-if="project.sourceUrl"
          active
          class="pr-2"
          end-icon="github"
          rel="noopener noreferrer"
          target="_blank"
          :to="project.sourceUrl"
          variant="outline"
        >
          Source
        </Link>
      </div>
    </div>

    <div
      v-if="images.length"
      class="grid grid-cols-3 gap-2 md:gap-4 lg:order-1 lg:basis-1/3
        lg:grid-cols-2 lg:grid-rows-2"
    >
      <figure
        v-for="(image, i) in images"
        :key="image.url"
        class="aspect-video overflow-hidden border-2 border-neutral
          lg:aspect-auto"
        :class="figureLayout[i]"
      >
        <img
          :alt="image.altText"
          class="size-full object-cover"
          loading="lazy"
          :src="image.url"
        />
      </figure>
    </div>

    <Icon
      class="absolute right-2 bottom-2 z-10 size-4 text-primary-softest"
      name="asterisk"
    />
  </article>
</template>

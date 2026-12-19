<script setup lang="ts">
import { computed } from 'vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import Link from '@/components/ui/Link/Link.vue'

interface GalleryImage {
  url: string
  altText: string
}

export interface ProjectItem {
  title: string
  url?: string
  status: 'LIVE' | 'PLANNING' | 'DESIGN'
  sourceUrl?: string
  description: string
  logo?: 'fractoid' | 'seanfree' | 'classtab' | 'tabber'
  previewImages?: GalleryImage[]
  tags: string[]
  startYear: number
}

const { project } = defineProps<{
  project: ProjectItem
}>()

const statusColor: Record<ProjectItem['status'], string> = {
  LIVE: 'bg-primary-strong',
  PLANNING: 'bg-secondary-strong',
  DESIGN: 'bg-success-strong',
}

const figureLayout = [
  '',
  'lg:col-start-1 lg:row-start-2',
  'lg:col-start-2 lg:row-span-2 lg:row-start-1',
]

const listItemStyle =
  'flex justify-between border-b border-dashed border-secondary-strong py-2 md:pb-4'

const images = computed(() => (project.previewImages ?? []).slice(0, 3))
</script>

<template>
  <article
    class="relative flex flex-col gap-2 overflow-hidden border
      border-secondary-strong bg-neutral-softer p-2 md:gap-4 md:p-4 lg:flex-row"
    :class="[
      'after:absolute after:right-0 after:bottom-0 after:size-14',
      'after:bg-secondary-strong',
      'after:[clip-path:polygon(100%_0,100%_100%,0_100%)]',
    ]"
  >
    <div class="flex flex-col gap-2 md:gap-4 lg:order-2 lg:basis-2/3">
      <h3
        class="text-display flex items-center gap-2 heading-2xl
          text-secondary-strong"
      >
        <Icon
          v-if="project.logo"
          :name="project.logo"
          class="size-12 md:size-14 lg:size-16"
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
              class="block size-2 animate-pulse"
              :class="statusColor[project.status]"
              aria-hidden="true"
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
              class="border border-neutral bg-neutral-soft px-2 py-1 text-sm"
            >
              {{ tag }}
            </span>
          </dd>
        </div>
      </dl>

      <div class="mt-auto flex gap-2 *:flex-1 md:gap-4 md:*:flex-none">
        <Link
          v-if="project.url"
          size="lg"
          active
          :to="project.url"
          rel="noopener noreferrer"
          target="_blank"
        >
          Visit Live
          <Icon name="arrowUpRight" />
        </Link>
        <Link
          v-if="project.sourceUrl"
          size="lg"
          active
          :to="project.sourceUrl"
          rel="noopener noreferrer"
          target="_blank"
          variant="outline"
        >
          Source
          <Icon name="github" />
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
        class="aspect-video overflow-hidden lg:aspect-auto"
        :class="figureLayout[i]"
      >
        <img
          class="size-full object-cover"
          :src="image.url"
          :alt="image.altText"
          loading="lazy"
        />
      </figure>
    </div>

    <Icon
      class="absolute right-3 bottom-3 z-10 size-5 text-ground"
      name="asterisk"
    />
  </article>
</template>

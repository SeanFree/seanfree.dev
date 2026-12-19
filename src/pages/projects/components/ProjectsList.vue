<script setup lang="ts">
import Icon from '@/components/ui/Icon/Icon.vue'
import Link from '@/components/ui/Link/Link.vue'
import { statusColor } from './utils'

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

defineProps<{
  projects: ProjectItem[]
}>()
</script>

<template>
  <ul class="flex flex-col gap-4">
    <li
      v-for="project in projects"
      :key="project.title"
      class="border-b-2 border-b-secondary-strong pb-4"
    >
      <article class="flex flex-col gap-2">
        <h3
          class="flex items-center justify-between gap-2 heading-lg font-display
            text-secondary-strong"
        >
          <div class="flex items-center gap-2">
            <Icon
              v-if="project.logo"
              :name="project.logo"
              class="size-8 md:size-10"
              :class="{
                'text-primary-strong': project.logo === 'seanfree',
              }"
            />
            {{ project.title }}
          </div>
          <span class="flex items-center gap-2 font-mono text-sm text-contrast">
            <span
              class="block size-2 animate-pulse"
              :class="statusColor[project.status]"
              aria-hidden="true"
            />
            {{ project.status }}
          </span>
        </h3>
        <p class="text-contrast">{{ project.description }}</p>
        <div class="flex items-end justify-between">
          <ul
            v-if="project.tags.length"
            class="flex flex-wrap gap-2 font-mono text-contrast"
          >
            <li
              v-for="tag in project.tags"
              :key="tag"
              class="border-2 border-neutral bg-neutral-soft px-2 py-1 text-sm"
            >
              {{ tag }}
            </li>
          </ul>

          <div class="mt-auto flex gap-2 *:flex-1 md:gap-4 md:*:flex-none">
            <Link
              v-if="project.url"
              size="sm"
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
              size="sm"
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
      </article>
    </li>
  </ul>
</template>

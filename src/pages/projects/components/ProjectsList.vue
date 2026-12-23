<script setup lang="ts">
import Icon from '@/components/ui/Icon/Icon.vue'
import Link from '@/components/ui/Link/Link.vue'

import type { ProjectItem } from '../projects'

import { statusColor } from './utils'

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
          class="flex flex-wrap items-center justify-between gap-2 font-display
            text-lg text-secondary-strong md:text-xl lg:text-2xl"
        >
          <div class="flex items-start gap-2">
            <Icon
              v-if="project.logo"
              class="size-8 md:size-10"
              :class="{
                'text-primary-strong': project.logo === 'seanfree',
              }"
              :name="project.logo"
            />
            {{ project.title }}
          </div>
          <span class="flex items-center gap-2 font-mono text-sm text-contrast">
            <span
              aria-hidden="true"
              class="block size-2 animate-pulse"
              :class="statusColor[project.status]"
            />
            {{ project.status }}
          </span>
        </h3>
        <p class="text-contrast">{{ project.description }}</p>
        <div class="flex flex-col gap-2 sm:flex-row md:gap-4">
          <ul
            v-if="project.tags.length"
            class="flex w-full flex-wrap justify-center gap-2 font-mono
              text-contrast sm:justify-start"
          >
            <li
              v-for="tag in project.tags"
              :key="tag"
              class="border-2 border-neutral bg-neutral-soft px-2 py-1 text-sm"
            >
              {{ tag }}
            </li>
          </ul>

          <div
            class="mt-auto flex w-full justify-center gap-2 *:flex-1
              sm:justify-end sm:*:flex-none md:gap-4"
          >
            <Link
              v-if="project.url"
              end-icon="arrowUpRight"
              rel="noopener noreferrer"
              size="sm"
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
              size="sm"
              target="_blank"
              :to="project.sourceUrl"
              variant="outline"
            >
              Source
            </Link>
          </div>
        </div>
      </article>
    </li>
  </ul>
</template>

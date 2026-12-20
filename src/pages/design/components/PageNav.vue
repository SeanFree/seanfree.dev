<script setup lang="ts">
import { computed, useId } from 'vue'
import { useRoute, type RouterLinkProps } from 'vue-router'

import type { LinkVariantProps } from '@/components/ui/Link/link.styles.ts'

import Button from '@/components/ui/Button/Button.vue'
import Collapsible from '@/components/ui/Collapsible/Collapsible.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import Link from '@/components/ui/Link/Link.vue'
import Popover from '@/components/ui/Popover/Popover.vue'
import { useScreenSize } from '@/composables/useScreenSize'

export interface PageNavItem {
  label: string
  to: RouterLinkProps['to']
}

export interface PageNavGroup {
  items: PageNavItem[]
  label: string
}

const {
  as = 'a',
  color = 'secondary',
  items,
} = defineProps<{
  as?: 'a' | 'RouterLink'
  color?: LinkVariantProps['color']
  items: PageNavItem[] | PageNavGroup[]
}>()

const { lg: isLg } = useScreenSize()

const id = useId()
const route = useRoute()
const isActive = (item: PageNavItem) =>
  as === 'RouterLink' ? undefined : route.fullPath.includes(item.to as string)

const isGroup = (item: PageNavItem | PageNavGroup): item is PageNavGroup =>
  'items' in item

const groups = computed<PageNavGroup[]>(() =>
  items.length && isGroup(items[0]!)
    ? (items as PageNavGroup[])
    : [{ items: items as PageNavItem[], label: '00' }],
)
</script>

<template>
  <nav>
    <ul
      class="flex gap-2 border-b-2 border-neutral-soft py-2 lg:flex-col lg:gap-0
        lg:border-b-0 lg:py-0"
    >
      <template v-if="isLg">
        <Collapsible
          v-for="group in groups"
          :key="group.label"
          as="li"
          class="flex flex-col"
          default-open
          :title="group.label"
        >
          <ul
            :aria-labelledby="
              group.label ? `PageNav-${id}-${group.label}` : undefined
            "
            class="flex flex-col py-1"
          >
            <li
              v-for="(item, j) in group.items"
              :key="`${group.label}-${j}`"
              class="w-full"
            >
              <Link
                :active="isActive(item)"
                :as="as"
                class="w-full justify-start"
                :color
                :to="item.to"
                variant="marker"
              >
                <span class="pl-1">{{ item.label }}</span>
              </Link>
            </li>
          </ul>
        </Collapsible>
      </template>
      <template v-else>
        <li
          v-for="group in groups"
          :key="group.label"
          class="flex items-center"
        >
          <Popover :padded="false">
            <template #trigger>
              <Button
                class="group data-[state=open]:text-primary-strong"
                variant="ghost"
              >
                {{ group.label }}
                <Icon
                  class="transition-transform group-data-[state=open]:rotate-180
                    motion-reduce:transition-none"
                  name="caretDown"
                />
              </Button>
            </template>
            <ul
              :aria-labelledby="
                group.label ? `PageNav-${id}-${group.label}` : undefined
              "
              class="flex flex-col gap-1"
            >
              <li
                v-for="(item, j) in group.items"
                :key="`${group.label}-${j}`"
                class="w-full"
              >
                <Link
                  :active="isActive(item)"
                  :as="as"
                  class="w-full justify-start"
                  :color
                  :to="item.to"
                  variant="marker"
                >
                  {{ item.label }}
                </Link>
              </li>
            </ul>
          </Popover>
        </li>
      </template>
    </ul>
  </nav>
</template>

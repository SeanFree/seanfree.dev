<script setup lang="ts">
import { computed, useId } from 'vue'
import { useRoute, type RouterLinkProps } from 'vue-router'
import { useScreenSize } from '@/composables/useScreenSize'
import Link from '@/components/ui/Link/Link.vue'
import Collapsible from '@/components/ui/Collapsible/Collapsible.vue'
import Popover from '@/components/ui/Popover/Popover.vue'
import Button from '@/components/ui/Button/Button.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import type { LinkVariantProps } from '@/components/ui/Link/link.styles.ts'

export interface PageNavItem {
  label: string
  to: RouterLinkProps['to']
}

export interface PageNavGroup {
  label: string
  items: PageNavItem[]
}

const {
  as = 'a',
  items,
  color = 'secondary',
} = defineProps<{
  as?: 'a' | 'RouterLink'
  items: PageNavItem[] | PageNavGroup[]
  color?: LinkVariantProps['color']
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
    : [{ label: '00', items: items as PageNavItem[] }],
)
</script>

<template>
  <nav>
    <ul
      class="flex gap-2 border-b-2 border-neutral-soft py-2 lg:flex-col lg:gap-0
        lg:border-t-2 lg:border-b-0 lg:py-0"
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
            class="flex flex-col gap-1 border-b-2 border-b-neutral-soft py-1"
          >
            <li
              v-for="(item, j) in group.items"
              :key="`${group.label}-${j}`"
              class="w-full"
            >
              <Link
                :as="as"
                class="w-full justify-start"
                :color
                :to="item.to"
                :active="isActive(item)"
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
                variant="ghost"
                class="group data-[state=open]:text-primary-strong"
              >
                {{ group.label }}
                <Icon
                  name="caretDown"
                  class="transition-transform group-data-[state=open]:rotate-180
                    motion-reduce:transition-none"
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
                  :as="as"
                  class="w-full justify-start"
                  :color
                  :to="item.to"
                  :active="isActive(item)"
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

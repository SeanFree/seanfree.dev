<script setup lang="ts">
import { computed, useId } from 'vue'
import { useRoute, type RouterLinkProps } from 'vue-router'
import Link from '@/components/ui/Link/Link.vue'
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'

import type { LinkVariantProps } from '@/components/ui/Link/link.styles.ts'

export interface SideNavItem {
  label: string
  to: RouterLinkProps['to']
}

export interface SideNavGroup {
  label?: string
  items: SideNavItem[]
}

const {
  as = 'a',
  items,
  color = 'secondary',
} = defineProps<{
  as?: 'a' | 'RouterLink'
  items: SideNavItem[] | SideNavGroup[]
  color?: LinkVariantProps['color']
}>()

const id = useId()
const route = useRoute()
const isActive = (item: SideNavItem) =>
  as === 'RouterLink' ? undefined : route.fullPath.includes(item.to as string)

const isGroup = (item: SideNavItem | SideNavGroup): item is SideNavGroup =>
  'items' in item

const groups = computed<SideNavGroup[]>(() =>
  items.length && isGroup(items[0]!)
    ? (items as SideNavGroup[])
    : [{ items: items as SideNavItem[] }],
)
</script>

<template>
  <nav class="flex flex-col gap-4">
    <section
      v-for="(group, i) in groups"
      :key="group.label ?? i"
      class="flex flex-col gap-2"
    >
      <ConsoleLabel
        v-if="group.label"
        :id="`sidenav-${id}-${i}`"
        as="h3"
        variant="comment"
      >
        {{ group.label }}
      </ConsoleLabel>
      <ul
        :aria-labelledby="group.label ? `sidenav-${id}-${i}` : undefined"
        class="flex flex-col gap-1"
      >
        <li v-for="(item, j) in group.items" :key="`${i}-${j}`" class="w-full">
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
    </section>
  </nav>
</template>

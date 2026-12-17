<script setup lang="ts">
import { computed, useId } from 'vue'
import { useRoute } from 'vue-router'
import Link from '../Link/Link.vue'
import ConsoleLabel from '../ConsoleLabel/ConsoleLabel.vue'

import type { UiSideNavItem, UiSideNavGroup } from '@/types'
import type { LinkVariantProps } from '../Link/link.styles.ts'

const {
  as = 'a',
  items,
  color = 'secondary',
} = defineProps<{
  as?: 'a' | 'RouterLink'
  items: UiSideNavItem[] | UiSideNavGroup[]
  color?: LinkVariantProps['color']
}>()

const id = useId()
const route = useRoute()
const isActive = (item: UiSideNavItem) =>
  as === 'RouterLink' ? undefined : route.fullPath.includes(item.to as string)

const isGroup = (
  item: UiSideNavItem | UiSideNavGroup,
): item is UiSideNavGroup => 'items' in item

const groups = computed<UiSideNavGroup[]>(() =>
  items.length && isGroup(items[0]!)
    ? (items as UiSideNavGroup[])
    : [{ items: items as UiSideNavItem[] }],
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
        v-if="group.label || group.index"
        :id="`sidenav-${id}-${i}`"
        as="h3"
        :index="group.index"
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
            class="w-full"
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

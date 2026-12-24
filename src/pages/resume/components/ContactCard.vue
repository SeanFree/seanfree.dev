<script setup lang="ts">
import type { IconName } from '@/components/ui/Icon/icons'

import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import Card from '@/components/ui/Card/Card.vue'
import Link from '@/components/ui/Link/Link.vue'

type ContactItem = {
  icon: IconName
  label: string
  target?: string
  to: string
}

const contactItems: ContactItem[] = [
  {
    icon: 'github',
    label: 'GITHUB',
    target: '_blank',
    to: 'https://github.com/SeanFree',
  },
  {
    icon: 'linkedin',
    label: 'LINKEDIN',
    target: '_blank',
    to: 'https://linkedin.com/in/sean-free',
  },
  {
    icon: 'codepen',
    label: 'CODEPEN',
    target: '_blank',
    to: 'https://codepen.io/seanfree',
  },
  {
    icon: 'kofi',
    label: 'KO-FI',
    target: '_blank',
    to: 'https://ko-fi.com/seanfree',
  },
]
</script>

<template>
  <Card color="primary" compact variant="ghost">
    <template #header>
      <ConsoleLabel variant="comment">cv::LINKS</ConsoleLabel>
    </template>
    <ul class="flex flex-col gap-2">
      <li
        v-for="{ to, icon, label, target } in contactItems"
        :key="label"
        class="border-b-2 border-dashed border-b-neutral-strong py-1"
      >
        <Link
          as="a"
          class="mt-auto w-full gap-2"
          color="primary"
          end-icon="arrowUpRight"
          rel="noopener noreferrer"
          size="sm"
          :start-icon="icon"
          :target
          :to
          variant="ghost"
        >
          <span class="me-auto">{{ label }}</span>
        </Link>
      </li>
    </ul>
  </Card>
</template>

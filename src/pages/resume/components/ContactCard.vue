<script setup lang="ts">
import type { IconName } from '@/components/ui/Icon/icons'

import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import Card from '@/components/ui/Card/Card.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import Link from '@/components/ui/Link/Link.vue'

type ContactItem = {
  icon: IconName
  label: string
  target?: string
  to: string
}

const contactItems: ContactItem[] = [
  {
    icon: 'email',
    label: 'EMAIL',
    to: 'mailto:seanfree@seanfree.dev',
  },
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
      <ConsoleLabel variant="comment">cv::CONTACT</ConsoleLabel>
    </template>
    <ul class="flex flex-col gap-2">
      <li
        v-for="{ to, icon, label, target } in contactItems"
        :key="label"
        class="border-b-2 border-dashed border-b-neutral-strong py-1"
      >
        <Link
          as="a"
          class="mt-auto w-full justify-between!"
          color="primary"
          rel="noopener noreferrer"
          size="sm"
          :target
          :to
          variant="ghost"
        >
          <span class="flex items-center gap-2">
            <Icon :name="icon" />
            {{ label }}
          </span>
          <Icon name="arrowUpRight" />
        </Link>
      </li>
    </ul>
  </Card>
</template>

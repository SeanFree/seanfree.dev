<script setup lang="ts">
import Card from '@/components/ui/Card/Card.vue'
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import Link from '@/components/ui/Link/Link.vue'
import type { IconName } from '@/components/ui/Icon/icons'

type ContactItem = {
  to: string
  icon: IconName
  label: string
  target?: string
}

const contactItems: ContactItem[] = [
  {
    to: 'mailto:seanfree@seanfree.dev',
    icon: 'email',
    label: 'EMAIL',
  },
  {
    to: 'https://github.com/SeanFree',
    icon: 'github',
    label: 'GITHUB',
    target: '_blank',
  },
  {
    to: 'https://linkedin.com/in/sean-free',
    icon: 'linkedin',
    label: 'LINKEDIN',
    target: '_blank',
  },
  {
    to: 'https://ko-fi.com/seanfree',
    icon: 'kofi',
    label: 'KO-FI',
    target: '_blank',
  },
]
</script>

<template>
  <Card variant="ghost" color="primary" compact>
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
          :to
          rel="noopener noreferrer"
          size="sm"
          :target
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

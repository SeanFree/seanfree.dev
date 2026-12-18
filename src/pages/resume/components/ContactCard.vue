<script setup lang="ts">
import Card from '@/components/ui/Card/Card.vue'
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import type { IconName } from '@/components/ui/Icon/icons'
import Link from '@/components/ui/Link/Link.vue'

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
]
</script>

<template>
  <Card variant="outline" color="primary" :header-divider="false">
    <template #header>
      <ConsoleLabel index="CV" variant="comment">CONTACT</ConsoleLabel>
    </template>
    <ul>
      <li
        v-for="{ to, icon, label } in contactItems"
        :key="label"
        class="border-b border-dashed border-b-primary-soft py-1"
      >
        <Link
          as="a"
          class="mt-auto w-full justify-between"
          color="primary"
          :to
          rel="noopener noreferrer"
          variant="ghost"
        >
          <span class="flex gap-2">
            <Icon :name="icon" />
            {{ label }}
          </span>
          <Icon name="arrowUpRight" />
        </Link>
      </li>
    </ul>
  </Card>
</template>

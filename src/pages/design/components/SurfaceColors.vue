<script setup lang="ts">
import { computed } from 'vue'

import SectionHeader from '@/components/app/SectionHeader.vue'
import { useTheme } from '@/composables/useTheme'

import { themeVars } from '../utils'
import TokenLabel from './TokenLabel.vue'

const { isDark, name: themeName } = useTheme()

const targets = computed(() =>
  themeVars[themeName.value][isDark.value ? 'dark' : 'light'].reduce(
    (acc, { name, value }) => {
      acc[name!] = value.slice('var(--color-'.length, -1)

      return acc
    },
    {} as Record<string, string>,
  ),
)
</script>

<template>
  <section>
    <SectionHeader as="h4" text="color::SURFACES" />
    <p class="text-lg text-contrast">
      Backgrounds, from the page up. Each step sits on the one before it.
    </p>
    <div class="flex flex-col gap-4 border-2 border-subtle bg-ground p-4">
      <TokenLabel name="bg-ground" :target="targets['--color-ground']" />
      <div class="flex flex-col gap-4 bg-surface p-4">
        <TokenLabel name="bg-surface" :target="targets['--color-surface']" />
        <div class="bg-surface-raised p-4 pb-12">
          <TokenLabel
            name="bg-surface-raised"
            :target="targets['--color-surface-raised']"
          />
        </div>
      </div>
    </div>
  </section>
</template>

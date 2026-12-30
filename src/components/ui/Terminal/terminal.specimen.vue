<script setup lang="ts">
import api from 'virtual:component-meta:./Terminal.vue'
import { computed, ref } from 'vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Terminal, { type TerminalEntry } from './Terminal.vue'

const entries = ref<TerminalEntry[]>([
  {
    command: 'whoami',
    output: 'guest',
    status: 'success',
  },
  {
    command: 'sudo make me a sandwich',
    output: 'guest is not in the sudoers file.',
    status: 'error',
  },
])

const componentAttrs = computed(() => ({
  entries: entries.value,
  onSubmit: (command: string) => {
    const index = entries.value.push({ command, status: 'pending' }) - 1

    setTimeout(() => {
      entries.value[index] = {
        command,
        output: `You typed: ${command}`,
        status: 'success',
      }
    }, 500)
  },
}))
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Terminal</h3>
    <ComponentSpecimen
      :api
      :component="Terminal"
      :component-attrs
      component-class="h-72 w-full max-w-xl"
      :initial="{
        branch: 'main',
        dirty: true,
        placeholder: 'Type a command',
        title: 'guest@seanfree.dev',
      }"
      name="terminal"
      :overrides="{ entries: { hidden: true } }"
    />
  </section>
</template>

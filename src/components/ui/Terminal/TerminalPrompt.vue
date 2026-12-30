<script setup lang="ts">
import { computed } from 'vue'

import { terminalPromptStyles } from './terminal.styles'

const { failed = terminalPromptStyles.defaultVariants.failed } = defineProps<{
  branch?: string
  directory?: string
  dirty?: boolean
  failed?: boolean
  prefix: string
}>()

const styles = computed(() => terminalPromptStyles({ failed }))
</script>

<template>
  <span aria-hidden="true" :class="styles.root()">
    <span :class="styles.arrow()">➜</span>
    <span v-if="directory" :class="styles.directory()">{{ directory }}</span>
    <template v-if="branch">
      <span :class="styles.prefix()">
        {{ prefix }}:(
        <span :class="styles.branch()">{{ branch }}</span>
        )
      </span>
      <span v-if="dirty" :class="styles.dirty()">✗</span>
    </template>
  </span>
</template>

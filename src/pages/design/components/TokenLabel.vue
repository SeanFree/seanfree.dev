<script setup lang="ts">
defineProps<{
  name: string
  target?: string
}>()
</script>

<template>
  <span class="flex flex-wrap gap-x-2 font-mono text-xs">
    <code class="font-bold">{{ name }}</code>
    <span v-if="target">→ {{ target }}</span>
  </span>
</template>

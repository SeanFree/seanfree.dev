<script setup lang="ts">
import type { UiColorRole } from '@/types'

defineProps<{
  name: UiColorRole
}>()

const bgClasses: Record<UiColorRole, string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  neutral: 'bg-neutral',
  danger: 'bg-danger',
  warning: 'bg-warning',
  success: 'bg-success',
  info: 'bg-info',
}
</script>

<template>
  <div class="flex flex-col gap-2">
    <h4 :class="bgClasses[name]" class="font-display uppercase text-black p-4">
      {{ name }}
    </h4>
  </div>
</template>

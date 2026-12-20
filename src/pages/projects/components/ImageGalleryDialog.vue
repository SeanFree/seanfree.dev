<script setup lang="ts">
import Dialog from '@/components/ui/Dialog/Dialog.vue'

export interface GalleryImage {
  altText: string
  url: string
}

defineProps<{
  images: GalleryImage[]
}>()
</script>

<template>
  <Dialog></Dialog>
</template>

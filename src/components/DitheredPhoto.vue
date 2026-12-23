<script setup lang="ts">
import ShaderPanel from '@/components/ShaderPanel.vue'
import { useThemeColors } from '@/composables/useThemeColors'
import vert from '@/shaders/main.vert'
import photoFrag from '@/shaders/photo.frag'

const { src } = defineProps<{
  src: string
  title: string
}>()

const colors = useThemeColors()
</script>

<template>
  <ShaderPanel
    :animate="false"
    :frag-source="photoFrag"
    :icon="false"
    :image-src="src"
    tag=""
    :title
    :uniforms="{
      uColorHighlight: {
        type: '3fv',
        value: colors.secondary.base,
      },
    }"
    :vert-source="vert"
  />
</template>

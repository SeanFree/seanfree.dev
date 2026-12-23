<script setup lang="ts">
import { ref } from 'vue'

import ShaderPanel from '@/components/ShaderPanel.vue'
import { useTheme } from '@/composables/useTheme'
import vert from '@/shaders/main.vert'
import photoFrag from '@/shaders/photo.frag'

import { readThemeColor } from '../animation/utils'

const { src } = defineProps<{
  src: string
  title: string
}>()

const { onThemeChange } = useTheme()

const colorHighlight = ref<[number, number, number]>()

const setColor = () => {
  colorHighlight.value = readThemeColor('--color-secondary-strong')
}

setColor()

onThemeChange(() => setColor())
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
        value: colorHighlight,
      },
    }"
    :vert-source="vert"
  />
</template>

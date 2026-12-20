<script setup lang="ts">
import api from 'virtual:component-meta:./Link.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Link from './Link.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Link</h3>
    <ComponentSpecimen
      :component="Link"
      :initial="{
        to: '#',
      }"
      :slots="{
        default: 'Link',
      }"
      :api
      name="Link"
    />
  </section>
</template>

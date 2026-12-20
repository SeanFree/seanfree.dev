<script setup lang="ts">
import api from 'virtual:component-meta:./Icon.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Icon from './Icon.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Icon</h3>
    <ComponentSpecimen
      :component="Icon"
      :initial="{
        name: 'seanfree',
      }"
      :api
      name="icon"
    />
  </section>
</template>

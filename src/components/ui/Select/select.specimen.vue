<script setup lang="ts">
import api from 'virtual:component-meta:./Select.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Select from './Select.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Select</h3>
    <ComponentSpecimen
      :component="Select"
      :initial="{
        options: ['Option 1', 'Option 2', 'Option 3'],
        placeholder: 'Select',
      }"
      :api
      name="Select"
    />
  </section>
</template>

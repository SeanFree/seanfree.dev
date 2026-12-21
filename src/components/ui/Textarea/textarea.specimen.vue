<script setup lang="ts">
import api from 'virtual:component-meta:./Textarea.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Textarea from './Textarea.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Textarea</h3>
    <ComponentSpecimen
      :api
      :component="Textarea"
      component-class="w-64"
      :initial="{
        modelValue: 'Textarea',
      }"
      name="textarea"
    />
  </section>
</template>

<script setup lang="ts">
import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'
import api from 'virtual:component-meta:./Collapsible.vue'
import Collapsible from './Collapsible.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Collapsible</h3>
    <ComponentSpecimen
      :component="Collapsible"
      component-class="min-w-72"
      :initial="{
        title: 'Collapsible',
      }"
      :slots="{
        default: 'Collapsible Content',
      }"
      :api
      name="collapsible"
    />
  </section>
</template>

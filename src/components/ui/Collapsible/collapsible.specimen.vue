<script setup lang="ts">
import api from 'virtual:component-meta:./Collapsible.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Collapsible from './Collapsible.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Collapsible</h3>
    <ComponentSpecimen
      :api
      :component="Collapsible"
      component-class="min-w-72"
      :initial="{
        title: 'Collapsible',
      }"
      name="collapsible"
    >
      <div class="p-2">Collapsible Content</div>
    </ComponentSpecimen>
  </section>
</template>

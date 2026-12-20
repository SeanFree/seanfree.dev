<script setup lang="ts">
import api from 'virtual:component-meta:./Card.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Card from './Card.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Card</h3>
    <ComponentSpecimen
      :component="Card"
      component-class="min-w-96"
      :api
      name="card"
      :slots="{
        header: 'Card Header',
        default: 'Card Body',
        footer: 'Card Footer',
      }"
    />
  </section>
</template>

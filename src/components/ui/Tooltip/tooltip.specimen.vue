<script setup lang="ts">
import api from 'virtual:component-meta:./Tooltip.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Button from '../Button/Button.vue'
import Tooltip from './Tooltip.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Tooltip</h3>
    <ComponentSpecimen
      :api
      :component="Tooltip"
      :initial="{
        content: 'Tooltip content',
      }"
      name="tooltip"
    >
      <Button>HOVER</Button>
    </ComponentSpecimen>
  </section>
</template>

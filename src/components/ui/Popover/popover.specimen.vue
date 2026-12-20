<script setup lang="ts">
import api from 'virtual:component-meta:./Popover.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Button from '../Button/Button.vue'
import Popover from './Popover.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Popover</h3>
    <ComponentSpecimen
      :component="Popover"
      :slots="{
        default: 'Popover Content',
      }"
      :api
      name="popover"
    >
      <template #trigger>
        <Button>OPEN</Button>
      </template>
    </ComponentSpecimen>
  </section>
</template>

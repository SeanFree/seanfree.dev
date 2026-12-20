<script setup lang="ts">
import api from 'virtual:component-meta:./Button.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Button from './Button.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Button</h3>
    <ComponentSpecimen
      :api
      :component="Button"
      name="button"
      :slots="{ default: 'BUTTON' }"
    />
  </section>
</template>

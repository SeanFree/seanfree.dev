<script setup lang="ts">
import api from 'virtual:component-meta:./Input.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Input from './Input.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Input</h3>
    <ComponentSpecimen
      :api
      :component="Input"
      component-class="w-64"
      :initial="{
        modelValue: 'Text input',
      }"
      name="input"
    />
  </section>
</template>

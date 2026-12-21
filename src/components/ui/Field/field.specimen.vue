<script setup lang="ts">
import api from 'virtual:component-meta:./Field.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Input from '../Input/Input.vue'
import Field from './Field.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Field</h3>
    <ComponentSpecimen
      :api
      :component="Field"
      component-class="w-64"
      :initial="{
        help: 'I usually reply within a day',
        hint: 'required',
        label: 'Email',
        required: true,
      }"
      name="field"
      :overrides="{ id: { hidden: true } }"
    >
      <!-- rendered inside Field at runtime, which the linter can't see -->
      <!-- eslint-disable-next-line vuejs-accessibility/form-control-has-label -->
      <Input class="w-full" placeholder="you@company.com" type="email" />
    </ComponentSpecimen>
  </section>
</template>

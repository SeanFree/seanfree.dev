<script setup lang="ts">
import api from 'virtual:component-meta:./Dialog.vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Button from '../Button/Button.vue'
import Dialog from './Dialog.vue'
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Dialog</h3>
    <ComponentSpecimen
      :component="Dialog"
      :slots="{
        default: 'Dialog Content',
      }"
      :initial="{
        title: 'Dialog Title',
      }"
      :api
      name="Dialog"
    >
      <template #trigger>
        <Button>OPEN</Button>
      </template>
      <template #footer="{ close }">
        <div class="flex justify-end">
          <Button variant="outline" size="sm" @click="close">CLOSE</Button>
        </div>
      </template>
    </ComponentSpecimen>
  </section>
</template>

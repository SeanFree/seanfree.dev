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
      :api
      :component="Dialog"
      :initial="{
        title: 'Dialog Title',
      }"
      name="dialog"
      :slots="{
        default: 'Dialog Content',
      }"
    >
      <template #trigger>
        <Button>OPEN</Button>
      </template>
      <template #footer="{ close }">
        <div class="flex justify-end">
          <Button size="sm" variant="outline" @click="close">CLOSE</Button>
        </div>
      </template>
    </ComponentSpecimen>
  </section>
</template>

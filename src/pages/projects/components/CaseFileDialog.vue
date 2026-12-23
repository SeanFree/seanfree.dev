<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import Button from '@/components/ui/Button/Button.vue'
import Dialog from '@/components/ui/Dialog/Dialog.vue'
import Field from '@/components/ui/Field/Field.vue'
import Icon from '@/components/ui/Icon/Icon.vue'
import Input from '@/components/ui/Input/Input.vue'

const router = useRouter()

const confirmation = ref('')
</script>

<template>
  <Dialog>
    <template #trigger>
      <Button
        aria-label="Open [redacted] case file"
        class="text-primary-strong"
        color="danger"
        start-icon="cat"
        variant="ghost"
      />
    </template>

    <template #title>
      <h3
        class="flex items-center gap-2 font-display text-4xl text-danger
          md:text-5xl lg:text-6xl"
      >
        <Icon class="size-10 md:size-13 lg:size-16" name="warning" />
        DANGER
      </h3>
    </template>
    <p class="text-center text-lg">
      You have requested access to a sensitive case file.
    </p>
    <p class="text-center text-lg">
      The subject is at large and has a history of property damage, breaking and
      entering, and obstruction. All info about the subject is classified and
      not to be distributed.
    </p>
    <Field class="mx-auto" label="Enter YES to continue">
      <Input v-model="confirmation" />
    </Field>

    <template #footer="{ close }">
      <div class="flex justify-end gap-2 md:gap-4">
        <Button color="primary" @click="close">TURN BACK</Button>
        <Button
          color="danger"
          :disabled="confirmation.toLowerCase() !== 'yes'"
          variant="outline"
          @click="router.push({ name: 'case-file' })"
        >
          OPEN FILE
        </Button>
      </div>
    </template>
  </Dialog>
</template>

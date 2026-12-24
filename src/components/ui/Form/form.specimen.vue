<script setup lang="ts">
import api from 'virtual:component-meta:./Form.vue'
import { computed, reactive, ref } from 'vue'

import ComponentSpecimen from '@/pages/design/components/ComponentSpecimen.vue'

import Button from '../Button/Button.vue'
import Field from '../Field/Field.vue'
import Input from '../Input/Input.vue'
import Select from '../Select/Select.vue'
import Textarea from '../Textarea/Textarea.vue'
import Form from './Form.vue'

const form = reactive({
  email: '',
  message: '',
  role: undefined as string | undefined,
})

const roles = ['Recruiter', 'Hiring manager', 'Other']

const serverErrors = ref<Record<string, string>>({})
const submitted = ref<Record<string, unknown>>()

const componentAttrs = computed(() => ({
  errors: serverErrors.value,
  onFormSubmit: (values: Record<string, unknown>) => {
    submitted.value = values
  },
}))

const toggleServerError = () => {
  serverErrors.value = serverErrors.value.email
    ? {}
    : { email: 'This address has already been used' }
}
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl text-contrast">Form</h3>
    <ComponentSpecimen
      :api
      :component="Form"
      :component-attrs
      component-class="w-full max-w-96"
      name="form"
      :overrides="{ errors: { hidden: true } }"
    >
      <Field label="Email" name="email" required>
        <Input
          v-model="form.email"
          class="w-full"
          placeholder="you@company.com"
          type="email"
        />
      </Field>

      <!-- Select has no native validation message, so validate supplies one -->
      <Field
        label="Role"
        name="role"
        required
        :validate="(value: unknown) => (value ? undefined : 'Select a role')"
      >
        <Select
          v-model="form.role"
          class="w-full"
          :options="roles"
          placeholder="Select a role"
        />
      </Field>

      <Field help="200 characters max" label="Message" name="message" required>
        <Textarea
          v-model="form.message"
          class="w-full"
          maxlength="200"
          rows="4"
        />
      </Field>

      <div class="flex flex-wrap gap-2">
        <Button type="submit">SEND</Button>
        <Button type="button" variant="outline" @click="toggleServerError">
          {{ serverErrors.email ? 'CLEAR' : 'SIMULATE' }} SERVER ERROR
        </Button>
      </div>

      <pre
        v-if="submitted"
        class="bg-neutral-soft p-3 font-mono text-xs text-neutral-strongest"
        >{{ JSON.stringify(submitted, null, 2) }}</pre
      >
    </ComponentSpecimen>
  </section>
</template>

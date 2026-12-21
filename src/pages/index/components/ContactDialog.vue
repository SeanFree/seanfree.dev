<script setup lang="ts">
import { reactive, ref, useTemplateRef, watch } from 'vue'

import Button from '@/components/ui/Button/Button.vue'
import Dialog from '@/components/ui/Dialog/Dialog.vue'
import Field from '@/components/ui/Field/Field.vue'
import Form from '@/components/ui/Form/Form.vue'
import Input from '@/components/ui/Input/Input.vue'
import Textarea from '@/components/ui/Textarea/Textarea.vue'
import { useTheme } from '@/composables/useTheme'
import { loadTurnstile } from '@/turnstile'

const contactEndpoint = '/api/contact'
const formId = 'contact-form'
const messageMaxLength = 2000

const initialForm = { company: '', email: '', message: '', name: '' }

const open = ref(false)
const turnstileEl = useTemplateRef('turnstileEl')
const form = reactive({ ...initialForm })

const honeypot = ref('')
const status = ref<'error' | 'idle' | 'sending' | 'sent'>('idle')
const serverErrors = ref<Record<string, string>>({})

const { isDark } = useTheme()
const turnstileToken = ref('')
let turnstileId: string | null | undefined

const resetTurnstile = () => {
  turnstileToken.value = ''
  if (turnstileId) turnstile.reset(turnstileId)
}

watch(turnstileEl, async (el, _, onCleanup) => {
  if (!el) return

  let mounted = true

  onCleanup(() => {
    mounted = false
    if (turnstileId) turnstile.remove(turnstileId)
    turnstileId = undefined
    turnstileToken.value = ''
  })

  try {
    if (typeof turnstile === 'undefined') await loadTurnstile()
  } catch {
    status.value = 'error'
    return
  }

  if (!mounted) return

  turnstileId = turnstile.render(el, {
    callback: (token) => (turnstileToken.value = token),
    'error-callback': () => {
      turnstileToken.value = ''
    },
    'expired-callback': () => {
      turnstileToken.value = ''
    },
    sitekey: import.meta.env.VITE_TURNSTILE_SITE_KEY,
    size: 'flexible',
    theme: isDark.value ? 'dark' : 'light',
  })
})

const send = async () => {
  status.value = 'sending'
  serverErrors.value = {}

  try {
    const response = await fetch(contactEndpoint, {
      body: JSON.stringify({
        ...form,
        turnstileToken: turnstileToken.value,
        website: honeypot.value,
      }),
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
    })

    if (response.ok) {
      status.value = 'sent'
      return
    }

    if (response.status === 422) {
      const { errors } = (await response.json()) as {
        errors?: Record<string, string>
      }
      serverErrors.value = errors ?? {}
      status.value = 'idle'
      return
    }

    resetTurnstile()
    status.value = 'error'
  } catch {
    resetTurnstile()
    status.value = 'error'
  }
}

watch(open, (isOpen) => {
  if (isOpen || status.value !== 'sent') return

  Object.assign(form, initialForm)
  honeypot.value = ''
  status.value = 'idle'
})
</script>

<template>
  <Dialog
    v-model:open="open"
    :description="
      status === 'sent'
        ? undefined
        : 'Hiring, collaborating or just saying hi, I\'ll get back to you.'
    "
    title="Get in touch"
  >
    <template #trigger>
      <Button
        color="inverted"
        end-icon="email"
        variant="outline"
        v-bind="$attrs"
        @click="loadTurnstile().catch(() => {})"
      >
        GET IN TOUCH
      </Button>
    </template>

    <p v-if="status === 'sent'" aria-live="polite" class="font-mono">
      MESSAGE SENT. Thanks, I'll reply to {{ form.email }} soon.
    </p>

    <Form v-else :id="formId" :errors="serverErrors" @form-submit="send">
      <Field label="Name" name="name" required>
        <Input v-model="form.name" autocomplete="name" class="w-full" />
      </Field>

      <Field label="Email" name="email" required>
        <Input
          v-model="form.email"
          autocomplete="email"
          class="w-full"
          type="email"
        />
      </Field>

      <Field hint="optional" label="Company" name="company">
        <Input
          v-model="form.company"
          autocomplete="organization"
          class="w-full"
        />
      </Field>

      <Field
        :hint="`${form.message.length}/${messageMaxLength}`"
        label="Message"
        name="message"
        required
      >
        <Textarea
          v-model="form.message"
          class="w-full"
          :maxlength="messageMaxLength"
          rows="5"
        />
      </Field>

      <label aria-hidden="true" class="absolute left-[-9999px]">
        Leave this empty
        <input
          v-model="honeypot"
          autocomplete="off"
          name="website"
          tabindex="-1"
          type="text"
        />
      </label>

      <div ref="turnstileEl" />

      <p
        v-if="status === 'error'"
        aria-live="polite"
        class="font-mono text-sm text-danger-strong"
      >
        Something went wrong sending that. Please try again in a moment.
      </p>
    </Form>

    <template #footer="{ close }">
      <div class="flex justify-end gap-2 md:gap-4">
        <Button v-if="status === 'sent'" @click="close">CLOSE</Button>
        <template v-else>
          <Button variant="outline" @click="close">CANCEL</Button>
          <Button
            :disabled="status === 'sending' || !turnstileToken"
            end-icon="email"
            :form="formId"
            type="submit"
          >
            {{ status === 'sending' ? 'SENDING…' : 'SEND' }}
          </Button>
        </template>
      </div>
    </template>
  </Dialog>
</template>

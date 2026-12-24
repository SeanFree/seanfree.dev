<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

import { useTheme } from '@/composables/useTheme'
import { loadTurnstile } from '@/turnstile'

const token = defineModel<string>('token', { default: '' })

const { isDark } = useTheme()

const container = useTemplateRef('container')
const failed = ref(false)

let mounted = true
let widgetId: string | null | undefined

const reset = () => {
  token.value = ''
  if (widgetId) turnstile.reset(widgetId)
}

onMounted(async () => {
  try {
    if (typeof turnstile === 'undefined') await loadTurnstile()
  } catch {
    failed.value = true
    return
  }

  if (!mounted) return

  widgetId = turnstile.render(container.value!, {
    callback: (value) => {
      token.value = value
      failed.value = false
    },
    'error-callback': () => {
      token.value = ''
      failed.value = true
    },
    'expired-callback': () => {
      token.value = ''
    },
    sitekey: import.meta.env.VITE_TURNSTILE_SITE_KEY,
    size: 'flexible',
    theme: isDark.value ? 'dark' : 'light',
  })
})

onBeforeUnmount(() => {
  mounted = false
  token.value = ''
  if (widgetId) turnstile.remove(widgetId)
})

defineExpose({ reset })
</script>

<template>
  <div>
    <div ref="container" />
    <p
      v-if="failed"
      class="mb-0 font-mono text-sm text-danger-strong"
      role="alert"
    >
      Couldn't verify that you're human. Turn off any ad blocker for this page,
      then close and reopen this form. Your message will be kept.
    </p>
  </div>
</template>

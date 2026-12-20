<script setup lang="ts">
import type { Slot } from 'vue'

import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from 'reka-ui'

import Button from '../Button/Button.vue'
import { dialogStyles } from './dialog.styles'

const { persistent = false } = defineProps<{
  title?: string
  description?: string
  persistent?: boolean
}>()

defineSlots<{
  default?: Slot
  trigger?: Slot
  title?: Slot
  footer?: Slot<{ close: () => void }>
}>()

defineEmits<{
  openAutoFocus: [event: Event]
  closeAutoFocus: [event: Event]
}>()

const open = defineModel<boolean>('open', { default: false })

const styles = dialogStyles()

const close = () => {
  open.value = false
}

const preventIfPersistent = (event: Event) => {
  if (persistent) event.preventDefault()
}
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger as-child>
      <slot name="trigger" />
    </DialogTrigger>

    <DialogPortal>
      <DialogOverlay :class="styles.overlay()" />

      <DialogContent
        as="div"
        :class="styles.content()"
        @open-auto-focus="$emit('openAutoFocus', $event)"
        @close-auto-focus="$emit('closeAutoFocus', $event)"
        @escape-key-down="preventIfPersistent"
        @pointer-down-outside="preventIfPersistent"
      >
        <div :class="styles.header()">
          <DialogTitle :class="styles.title()">
            <slot name="title">{{ title }}</slot>
          </DialogTitle>

          <DialogClose v-if="!persistent" as-child>
            <Button
              aria-label="Close"
              color="primary"
              variant="ghost"
              start-icon="close"
              size="sm"
            />
          </DialogClose>
        </div>

        <DialogDescription :class="styles.description()">
          <slot>{{ description }}</slot>
        </DialogDescription>

        <div v-if="$slots.footer" :class="styles.footer()">
          <slot name="footer" :close />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

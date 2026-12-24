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
  description?: string
  persistent?: boolean
  title?: string
}>()

defineSlots<{
  default?: Slot
  description?: Slot
  footer?: Slot<{ close: () => void }>
  title?: Slot
  trigger?: Slot
}>()

defineEmits<{
  closeAutoFocus: [event: Event]
  openAutoFocus: [event: Event]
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
        @close-auto-focus="$emit('closeAutoFocus', $event)"
        @escape-key-down="preventIfPersistent"
        @open-auto-focus="$emit('openAutoFocus', $event)"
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
              size="sm"
              start-icon="close"
              variant="ghost"
            />
          </DialogClose>
        </div>

        <div :class="styles.body()">
          <DialogDescription
            v-if="description || $slots.description"
            :class="styles.description()"
          >
            <slot name="description">{{ description }}</slot>
          </DialogDescription>

          <slot />
        </div>

        <div v-if="$slots.footer" :class="styles.footer()">
          <slot :close name="footer" />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

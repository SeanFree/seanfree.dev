<script setup lang="ts">
import type { Slot } from 'vue'

import { computed, nextTick, onMounted, ref, useTemplateRef, watch } from 'vue'

import { terminalStyles, type TerminalVariantProps } from './terminal.styles'
import TerminalPrompt from './TerminalPrompt.vue'

export interface TerminalEntry {
  command: string
  output?: string
  status: 'error' | 'pending' | 'success'
}

const {
  ariaLabel = 'Command',
  directory = '',
  entries = [],
  prefix = 'sxf',
  size = terminalStyles.defaultVariants.size,
  variant = terminalStyles.defaultVariants.variant,
} = defineProps<{
  ariaLabel?: string
  branch?: string
  directory?: string
  dirty?: boolean
  /**
   * @displayType TerminalEntry[]
   */
  entries?: TerminalEntry[]
  placeholder?: string
  prefix?: string
  size?: TerminalVariantProps['size']
  title?: string
  variant?: TerminalVariantProps['variant']
}>()

const emit = defineEmits<{
  submit: [command: string]
}>()

defineSlots<{
  output?: Slot<{ entry: TerminalEntry }>
}>()

const body = useTemplateRef('body')
const input = ref('')

const historyIndex = ref(entries.length)

const lastStatus = computed(() => entries.at(-1)?.status)
const pending = computed(() => lastStatus.value === 'pending')

const styles = computed(() =>
  terminalStyles({ pending: pending.value, size, variant }),
)

const scrollToBottom = () => {
  if (body.value) body.value.scrollTop = body.value.scrollHeight
}

const submit = () => {
  const command = input.value.trim()

  if (!command || pending.value) return

  input.value = ''
  scrollToBottom()
  emit('submit', command)
}

const recall = (offset: number) => {
  if (pending.value) return

  historyIndex.value = Math.min(
    Math.max(historyIndex.value + offset, 0),
    entries.length,
  )
  input.value = entries[historyIndex.value]?.command ?? ''
}

onMounted(scrollToBottom)

watch(
  () => entries.length,
  (length) => {
    historyIndex.value = length
  },
)

watch(
  () => entries,
  async () => {
    if (!body.value) return

    const { clientHeight, scrollHeight, scrollTop } = body.value
    const atBottom = scrollHeight - scrollTop - clientHeight <= 1

    await nextTick()

    if (atBottom) scrollToBottom()
  },
  { deep: true },
)
</script>

<template>
  <div :class="styles.root()">
    <div v-if="title" :class="styles.header()">{{ title }}</div>

    <div ref="body" :class="styles.body()">
      <div :aria-busy="pending" :aria-label="title ?? 'Terminal'" role="log">
        <div v-for="(entry, index) in entries" :key="index">
          <div>
            <TerminalPrompt
              :branch
              :directory
              :dirty
              :failed="entries[index - 1]?.status === 'error'"
              :prefix
            />
            <span :class="styles.command()">{{ entry.command }}</span>
          </div>
          <div
            v-if="entry.output || entry.status === 'pending'"
            :class="styles.output({ error: entry.status === 'error' })"
          >
            <slot :entry name="output">
              <span>{{ entry.output }}</span>
            </slot>
            <span
              v-if="entry.status === 'pending'"
              aria-hidden="true"
              :class="styles.cursor()"
            />
          </div>
        </div>
      </div>

      <form :class="styles.form()" @submit.prevent="submit">
        <label :class="styles.inputLine()">
          <TerminalPrompt
            :branch
            :directory
            :dirty
            :failed="lastStatus === 'error'"
            :prefix
          />
          <input
            v-model="input"
            :aria-label
            autocapitalize="off"
            autocomplete="off"
            :class="styles.input()"
            enterkeyhint="send"
            maxlength="500"
            :placeholder
            :readonly="pending"
            spellcheck="false"
            type="text"
            @keydown.down.prevent="recall(1)"
            @keydown.up.prevent="recall(-1)"
          />
        </label>
      </form>
    </div>
  </div>
</template>

import { createGlobalState, useSessionStorage } from '@vueuse/core'
import { computed } from 'vue'

export const caseFileSessionStorageKey = 'seanfree.dev:case-file-ack'

export const useSessionAcknowledge = (
  key: string,
  initialValue: boolean = false,
) => {
  const storedValue = useSessionStorage(key, initialValue)

  const hasAcknowledged = computed(() => storedValue.value === true)
  const setAcknowledged = (value: boolean) => (storedValue.value = value)

  return {
    hasAcknowledged,
    setAcknowledged,
    storedValue,
  }
}

export const useCaseFileAcknowledge = createGlobalState(() =>
  useSessionAcknowledge(caseFileSessionStorageKey),
)

import type { Booleanish } from '@/types'

export const toBool = (value: Booleanish): boolean | undefined => {
  if (typeof value === 'boolean') return value
  if (value === 'true') return true
  if (value === 'false') return false

  console.warn(`Invalid Booleanish value: ${value}`)

  return undefined
}

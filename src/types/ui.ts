import tokens from '@/styles/generated/tokens.json'

export type UiColorRole =
  | 'primary'
  | 'secondary'
  | 'neutral'
  | 'danger'
  | 'success'
  | 'warning'
  | 'info'

export type UiRampName = keyof (typeof tokens)['color']

export interface UiSelectOption<T = string> {
  label: string
  value: T
}

export interface UiSideNavItem {
  label: string
  to: string
}

export interface UiSideNavGroup {
  index?: string
  label?: string
  items: UiSideNavItem[]
}

export type UiColor =
  | 'primary'
  | 'secondary'
  | 'neutral'
  | 'error'
  | 'success'
  | 'warning'
  | 'info'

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

import type { RouterLinkProps } from 'vue-router'

export type UiColorRole =
  | 'primary'
  | 'secondary'
  | 'neutral'
  | 'danger'
  | 'success'
  | 'warning'
  | 'info'

export type UiRampName =
  | 'slate'
  | 'stone'
  | 'cinder'
  | 'flare-red'
  | 'thermite-orange'
  | 'voltage-yellow'
  | 'acid-green'
  | 'isotope-green'
  | 'coolant-cyan'
  | 'electric-blue'
  | 'ion-indigo'
  | 'ultra-violet'

export interface UiSelectOption<T = string> {
  label: string
  value: T
  className?: string
}

export interface UiSideNavItem {
  label: string
  to: RouterLinkProps['to']
}

export interface UiSideNavGroup {
  index?: string
  label?: string
  items: UiSideNavItem[]
}

export type Numberish = number | `${number}`
export type Booleanish = boolean | `${true | false}`

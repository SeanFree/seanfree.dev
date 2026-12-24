export type ComponentApiOption = string | number | boolean

export type ComponentApiPrimitive = 'string' | 'number'

export interface ComponentApiProp {
  default?: string
  description: string
  name: string
  open: boolean
  options?: ComponentApiOption[]
  primitives: ComponentApiPrimitive[]
  required: boolean
  type: string
}

export interface ComponentApiMember {
  description: string
  name: string
  type: string
}

export interface ComponentApi {
  description: string
  events: ComponentApiMember[]
  props: ComponentApiProp[]
  slots: ComponentApiMember[]
}

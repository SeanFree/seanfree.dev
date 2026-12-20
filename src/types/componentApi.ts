export type ComponentApiOption = string | number | boolean

export type ComponentApiPrimitive = 'string' | 'number'

export interface ComponentApiProp {
  name: string
  type: string
  description: string
  default?: string
  required: boolean
  options?: ComponentApiOption[]
  primitives: ComponentApiPrimitive[]
  open: boolean
}

export interface ComponentApiMember {
  name: string
  type: string
  description: string
}

export interface ComponentApi {
  description: string
  props: ComponentApiProp[]
  slots: ComponentApiMember[]
  events: ComponentApiMember[]
}

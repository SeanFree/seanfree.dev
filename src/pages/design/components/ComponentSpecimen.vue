<script setup lang="ts" generic="T extends Component">
import {
  computed,
  reactive,
  type AllowedComponentProps,
  type Component,
  type ComponentInstance,
  type VNodeProps,
} from 'vue'

import type {
  ComponentApi,
  ComponentApiOption,
  ComponentApiProp,
} from '@/types/componentApi'

import ComponentEvents from './ComponentEvents.vue'
import ComponentProps from './ComponentProps.vue'
import ComponentSlots from './ComponentSlots.vue'

export interface SpecimenOverride {
  hidden?: boolean
  options?: ComponentApiOption[]
}

// drop index signatures, which hide the named keys from Omit and keyof
type NamedOnly<O> = {
  [K in keyof O as string extends K
    ? never
    : number extends K
      ? never
      : K]: O[K]
}

type SlotName = keyof NamedOnly<ComponentInstance<T>['$slots']> & string

// the component's own props, without key, ref, class, style etc.
type OwnProps = Omit<
  NamedOnly<ComponentInstance<T>['$props']>,
  keyof VNodeProps | keyof AllowedComponentProps
>

const {
  api,
  component,
  initial = {},
  overrides = {},
  slots = {},
} = defineProps<{
  api: ComponentApi
  component: T
  componentAttrs?: Record<string, unknown>
  componentClass?: string
  initial?: Partial<OwnProps>
  name: string
  overrides?: Partial<Record<keyof OwnProps, SpecimenOverride>>
  slots?: Partial<Record<SlotName, string>>
}>()

// slots passed to the specimen are forwarded to the component
const forwardedSlots =
  defineSlots<Partial<NamedOnly<ComponentInstance<T>['$slots']>>>()

const forwardedSlotNames = Object.keys(forwardedSlots) as SlotName[]

type RuntimeProp = { default?: unknown; type?: unknown }

const runtimeProps =
  (component as { props?: Record<string, RuntimeProp> }).props ?? {}

const resolveDefault = (propName: string): unknown => {
  const runtimeProp = runtimeProps[propName]

  if (!runtimeProp) return undefined

  const { default: value, type } = runtimeProp

  if (typeof value === 'function' && type !== Function) return value()
  if (value === undefined && type === Boolean) return false

  return value
}

// api prop names are plain strings, so index through untyped views
const initialValues: Record<string, unknown> = initial
const propOverrides: Record<string, SpecimenOverride | undefined> = overrides

const visibleProps = computed(() =>
  api.props.reduce((acc, prop) => {
    const override = propOverrides[prop.name]

    if (override?.hidden) return acc

    acc.push(
      override?.options
        ? { ...prop, open: false, options: override.options }
        : prop,
    )
    return acc
  }, [] as ComponentApiProp[]),
)

const defaults = api.props.reduce(
  (acc, prop) => {
    acc[prop.name] = resolveDefault(prop.name)

    return acc
  },
  {} as Record<string, unknown>,
)

const state = reactive<Record<string, unknown>>(
  api.props.reduce(
    (acc, prop) => {
      acc[prop.name] =
        prop.name in initialValues
          ? initialValues[prop.name]
          : defaults[prop.name]

      return acc
    },
    {} as Record<string, unknown>,
  ),
)

const slotState = reactive<Record<string, string>>({
  ...slots,
} as Record<string, string>)

const boundProps = computed(() =>
  Object.entries(state).reduce(
    (acc, [propName, value]) => {
      if (value !== undefined) acc[propName] = value

      return acc
    },
    {} as Record<string, unknown>,
  ),
)

const boundSlots = computed(() =>
  Object.entries(slotState).reduce(
    (acc, [slotName, text]) => {
      if (text && !(slotName in forwardedSlots)) acc[slotName] = text

      return acc
    },
    {} as Record<string, string>,
  ),
)

type Listeners = {
  [name: `onUpdate:${string}`]: (value: unknown) => void
}

const listeners = computed(() =>
  api.events.reduce((acc, event) => {
    if (event.name.startsWith('update:')) {
      acc[`onUpdate:${event.name.slice('update:'.length)}`] = (
        value: unknown,
      ) => {
        state[event.name.slice('update:'.length)] = value
      }
    }

    return acc
  }, {} as Listeners),
)

const setProp = (propName: string, value: unknown) => {
  state[propName] = value
}

const setSlot = (slotName: string, value: string) => {
  slotState[slotName] = value
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <p v-if="api.description" class="text-lg text-contrast">
      {{ api.description }}
    </p>

    <div
      class="flex min-h-40 items-center justify-center border-2
        border-neutral-soft dot-matrix p-8"
    >
      <component
        :is="component"
        v-bind="{ ...boundProps, ...listeners, ...componentAttrs }"
        :class="componentClass"
      >
        <template
          v-for="(text, slotName) in boundSlots"
          :key="slotName"
          #[slotName]
        >
          {{ text }}
        </template>

        <template
          v-for="slotName in forwardedSlotNames"
          :key="slotName"
          #[slotName]="slotProps"
        >
          <slot :name="slotName" v-bind="slotProps ?? {}" />
        </template>
      </component>
    </div>

    <ComponentProps
      :defaults
      :items="visibleProps"
      :name
      :values="state"
      @update="setProp"
    />

    <ComponentSlots
      v-if="api.slots.length"
      :items="api.slots"
      :name
      :values="slotState"
      @update="setSlot"
    />

    <ComponentEvents v-if="api.events.length" :items="api.events" :name />
  </div>
</template>

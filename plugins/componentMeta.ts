import type { Plugin } from 'vite'

import { fileURLToPath, URL } from 'node:url'
import {
  createChecker,
  type PropertyMeta,
  type PropertyMetaSchema,
} from 'vue-component-meta'

import type {
  ComponentApi,
  ComponentApiOption,
  ComponentApiPrimitive,
  ComponentApiProp,
} from '../src/types/componentApi'

const prefix = 'virtual:component-meta:'
// suffix keeps the resolved id from ending in `.vue` so plugin-vue ignores it
const resolvedPrefix = '\0component-meta:'
const resolvedSuffix = '.meta'

const tsconfig = fileURLToPath(new URL('../tsconfig.app.json', import.meta.url))

const parseLiteral = (member: string): ComponentApiOption | undefined => {
  if (member === 'true') return true
  if (member === 'false') return false

  try {
    const value: unknown = JSON.parse(member)

    if (typeof value === 'string' || typeof value === 'number') return value
  } catch {
    // not a literal
  }
  return undefined
}

const toApiProp = (prop: PropertyMeta): ComponentApiProp => {
  const members: PropertyMetaSchema[] =
    typeof prop.schema === 'object' && prop.schema.kind === 'enum'
      ? (prop.schema.schema ?? [])
      : [prop.schema]

  const options: ComponentApiOption[] = []
  const primitives: ComponentApiPrimitive[] = []

  let open = false

  for (const member of members) {
    const type = typeof member === 'string' ? member : member.type

    if (type === 'undefined') continue

    const literal = parseLiteral(type)

    if (literal !== undefined) {
      options.push(literal)
      continue
    }

    open = true

    if (type === 'string' || type === 'number') primitives.push(type)
  }

  const displayType = prop.tags.find((tag) => tag.name === 'displayType')?.text

  return {
    name: prop.name,
    type: displayType ?? prop.type,
    description: prop.description,
    default: prop.default,
    required: prop.required,
    options: options.length ? options : undefined,
    primitives,
    open,
  }
}

/**
 * Exposes `vue-component-meta` output as virtual modules:
 * `import api from 'virtual:component-meta:@/components/ui/Button/Button.vue'`
 */
export const componentMeta = (): Plugin => {
  let checker: ReturnType<typeof createChecker> | undefined

  const getChecker = () =>
    (checker ??= createChecker(tsconfig, { schema: true }))

  return {
    name: 'component-meta',
    enforce: 'pre',

    async resolveId(id, importer) {
      if (!id.startsWith(prefix)) return

      const resolved = await this.resolve(id.slice(prefix.length), importer, {
        skipSelf: true,
      })

      if (!resolved) return

      return resolvedPrefix + resolved.id + resolvedSuffix
    },

    load(id) {
      if (!id.startsWith(resolvedPrefix)) return

      const file = id.slice(resolvedPrefix.length, -resolvedSuffix.length)

      this.addWatchFile(file)

      const meta = getChecker().getComponentMeta(file)
      const api: ComponentApi = {
        description: meta.description ?? '',
        props: meta.props.filter((prop) => !prop.global).map(toApiProp),
        slots: meta.slots.map(({ name, type, description }) => ({
          name,
          type,
          description,
        })),
        events: meta.events.map(({ name, type, description }) => ({
          name,
          type,
          description,
        })),
      }

      return `export default ${JSON.stringify(api)}`
    },

    hotUpdate({ file, read, modules }) {
      if (!checker || !/\.(vue|ts)$/.test(file)) return

      return (async () => {
        checker.updateFile(file, await read())

        const { moduleGraph } = this.environment
        const metaModules = [...moduleGraph.idToModuleMap.values()].filter(
          (mod) => mod.id?.startsWith(resolvedPrefix),
        )

        metaModules.forEach((mod) => moduleGraph.invalidateModule(mod))

        return [...modules, ...metaModules]
      })()
    },
  }
}

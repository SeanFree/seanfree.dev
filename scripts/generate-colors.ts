import {
  bundle,
  type Declaration,
  type ReturnedRule,
  type TokenOrValue,
} from 'lightningcss'
import path from 'node:path'
import fs from 'node:fs'

import type { ColorSpace, ColorToken } from '@terrazzo/token-types'

type Ramp = Record<string, ColorToken>
type DTCG = {
  $schema: string
  $description: string
  color: Record<string, unknown>
}

const BASE_DIR = path.resolve(import.meta.dirname, '../src/styles/base')
const OUT_DIR = path.resolve(import.meta.dirname, '../src/styles/generated')
const SCHEMA = 'https://www.designtokens.org/schemas/2025.10/format.json'

const header = (source: string) => `/**
 * DO NOT EDIT.
 *
 * Generated from ${source} by scripts/generate-colors.ts.
 */
`

const write = (file: string, contents: string) => {
  const out = path.join(OUT_DIR, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, contents, 'utf-8')
}

const round = (n: number) => Number(n.toFixed(4))

/* Ramps → ramps.css (@theme) + tokens.json */

const ramps: Record<string, Ramp> = {}

const rgb = (name: string, r: number, g: number, b: number): Declaration => ({
  property: 'custom',
  value: {
    name,
    value: [{ type: 'color', value: { type: 'rgb', r, g, b, alpha: 1 } }],
  },
})

const reset: Declaration = {
  property: 'custom',
  value: {
    name: '--color-*',
    value: [{ type: 'token', value: { type: 'ident', value: 'initial' } }],
  },
}

// Injected by the Rule visitor below, not ramp steps
const defaults = ['--color-*', '--color-white', '--color-black']

const { code: rampsCode } = bundle({
  filename: path.join(BASE_DIR, 'ramps.base.css'),
  visitor: {
    Declaration: {
      custom(prop) {
        if (defaults.includes(prop.name)) return
        const match = /^--color-(.+)-(\d+)$/.exec(prop.name)
        if (!match) throw new Error(`Unexpected ramp variable: ${prop.name}`)

        const [, ramp = '', step = ''] = match
        const color = prop.value[0]?.value as {
          type: ColorSpace
          l: number
          c: number
          h: number
        }

        ramps[ramp] ??= {}
        ramps[ramp][step] = {
          $type: 'color',
          $value: {
            colorSpace: color.type,
            components: [round(color.l), round(color.c), round(color.h)],
          },
        }
      },
    },
    Rule: {
      style(rule) {
        rule.value.declarations.declarations.unshift(
          reset,
          rgb('--color-white', 255, 255, 255),
          rgb('--color-black', 0, 0, 0),
        )
        return {
          type: 'custom',
          value: {
            name: 'theme',
            prelude: { type: 'token-list', value: [] },
            body: { type: 'declaration-list', value: rule.value.declarations },
            loc: rule.value.loc,
          },
        } as unknown as ReturnedRule
      },
    },
  },
})

write(
  'ramps.css',
  `${header('src/styles/base/ramps.base.css')}
${rampsCode.toString().replace('@theme  {', '@theme {')}`,
)

write(
  'tokens.json',
  JSON.stringify(
    {
      $schema: SCHEMA,
      $description:
        '(EXPERIMENTAL) As of 2026-12-14, Figma does not support OKLCH. This file may be imported to Figma using community tooling like figma-token-bridge, but it is not guaranteed to work.',
      color: ramps,
    } satisfies DTCG,
    null,
    2,
  ) + '\n',
)

/* Themes + status → themes.css + per-theme tokens.json */

type Roles = Map<string, string> // --color-role-shade → ramp alias, e.g. stone.50
type Block = { selector: string; roles: Roles }

const readBlocks = (file: string) => {
  const blocks: Block[] = []
  const { code } = bundle({
    filename: file,
    visitor: {
      Rule: {
        style(rule) {
          const roles: Roles = new Map()
          for (const decl of rule.value.declarations.declarations) {
            if (decl.property !== 'custom') continue
            const ref = (decl.value.value as TokenOrValue[]).find(
              (t) => t.type === 'var',
            )
            const target = ref?.type === 'var' ? ref.value.name.ident : ''
            const alias = /^--color-(.+)-(\d+)$/.exec(target)
            if (!alias)
              throw new Error(`Expected a ramp var() for ${decl.value.name}`)
            roles.set(decl.value.name, `${alias[1]}.${alias[2]}`)
          }
          blocks.push({
            selector: rule.value.selectors
              .map((s) => s.map((c) => JSON.stringify(c)).join(''))
              .join(','),
            roles,
          })
        },
      },
    },
  })
  return { css: code.toString(), blocks }
}

const status = readBlocks(path.join(BASE_DIR, 'status.base.css'))
const [statusLight, statusDark] = status.blocks as [Block, Block]

const themeFiles = fs
  .readdirSync(path.join(BASE_DIR, 'themes'))
  .filter((f) => f.endsWith('.base.css'))
  .sort()

const themes = themeFiles.map((file) => ({
  file,
  name: file.replace('.base.css', ''),
  ...readBlocks(path.join(BASE_DIR, 'themes', file)),
}))

// Register every role name with Tailwind so utilities like bg-primary exist
const roleNames = new Set<string>()
for (const roles of [
  ...(themes[0]?.blocks ?? []).slice(0, 1),
  statusLight,
].map((b) => b.roles))
  for (const name of roles.keys()) roleNames.add(name)

const reference = `@theme reference {
${[...roleNames].map((name) => `  ${name}: currentcolor;`).join('\n')}
}`

write(
  'themes.css',
  `${header('src/styles/base/themes/*.base.css and status.base.css')}
${reference}

/* status.base.css */
${status.css.trimEnd()}
${themes.map((t) => `\n/* ${t.file} */\n${t.css.trimEnd()}`).join('\n')}
`,
)

// --color-neutral-soft → ['neutral', 'soft'], --color-neutral → ['neutral', '$root']
const SHADES = ['softest', 'softer', 'soft', 'strong', 'stronger', 'strongest']
const toPath = (name: string) => {
  const key = name.replace(/^--color-/, '')
  const shade = SHADES.find((s) => key.endsWith(`-${s}`))
  if (shade) return [key.slice(0, -shade.length - 1), shade]
  return key === 'ground' ? [key] : [key, '$root']
}

const toDTCG = (name: string, roles: Roles[]) => {
  const color: Record<string, Record<string, unknown>> = {}
  for (const map of roles) {
    for (const [role, alias] of map) {
      const token = { $type: 'color', $value: `{color.${alias}}` }
      const [group, shade] = toPath(role) as [string, string?]
      if (!shade) color[group] = token
      else (color[group] ??= {})[shade] = token
    }
  }
  return {
    $schema: SCHEMA,
    $description: `Color roles for the ${name} theme. Values are aliases to the ramps in tokens.json.`,
    color,
  }
}

for (const { name, blocks } of themes) {
  const [light, dark] = blocks as [Block, Block]
  for (const [id, block, statusBlock] of [
    [name, light, statusLight],
    [`${name}-dark`, dark, statusDark],
  ] as const) {
    write(
      `themes/${id}.tokens.json`,
      JSON.stringify(toDTCG(id, [block.roles, statusBlock.roles]), null, 2) +
        '\n',
    )
  }
}

write(
  'index.css',
  `${header('scripts/generate-colors.ts')}
@import './ramps.css';
@import './themes.css';
`,
)

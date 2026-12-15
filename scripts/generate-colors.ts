import { bundle, type Declaration, type ReturnedRule } from 'lightningcss'
import path from 'node:path'
import fs from 'node:fs'

import type { ColorSpace, ColorToken } from '@terrazzo/token-types'

type Ramp = Record<string, ColorToken>
type ColorTokens = Record<string, Ramp>
type DTCG = {
  $schema: string
  $description: string
  color: ColorTokens
}

const OUT_DIR = path.resolve(import.meta.dirname, '../src/tokens/generated')

const dtcg: DTCG = {
  $schema: 'https://www.designtokens.org/schemas/2025.10/format.json',
  $description: `(EXPERIMENTAL) as of 2026/12/14 figma does not support OKLCH. This file may be imported to Figma using community tooling like figma-token-bridge, but it's not guaranteed to work.`,
  color: {},
}

const round = (n: number) => Number(n.toFixed(4))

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
    name: '--*',
    value: [{ type: 'token', value: { type: 'ident', value: 'initial' } }],
  },
}

const defaults = ['--*', '--white', '--black']

const { code } = bundle({
  filename: path.resolve(import.meta.dirname, '../src/tokens/ramps.raw.css'),
  visitor: {
    Declaration: {
      custom(prop) {
        if (!defaults.includes(prop.name)) {
          const match = /^--(.+)-(\d+)$/.exec(prop.name)
          if (!match) throw new Error(`Unexpected ramp variable: ${prop.name}`)

          const [, ramp, step] = match

          if (!dtcg.color[ramp]) dtcg.color[ramp] = {}

          const { l, c, h, alpha } = prop.value[0].value as {
            l: number
            c: number
            h: number
            alpha: number
          }

          dtcg.color[ramp][step] = {
            $type: 'color',
            $value: {
              colorSpace: (prop.value[0].value as { type: ColorSpace }).type,
              components: [round(l), round(c), round(h)],
              alpha,
            },
          }
        }

        return {
          property: 'custom',
          value: { ...prop, name: `--color-${prop.name.slice(2)}` },
        }
      },
    },
    Rule: {
      style(rule) {
        rule.value.declarations.declarations.unshift(
          reset,
          rgb('--white', 255, 255, 255),
          rgb('--black', 0, 0, 0),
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

// Prepend comment and remove extra space in generated directive
const rampsCSS = `/**
 * DO NOT EDIT.
 *
 * Generated from src/tokens/ramps.raw.css by scripts/generate-colors.ts.
 */

${code.toString().replace('@theme  {', '@theme {')}`

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR)

fs.writeFileSync(path.join(OUT_DIR, 'ramps.css'), rampsCSS, 'utf-8')
fs.writeFileSync(
  path.join(OUT_DIR, 'tokens.json'),
  JSON.stringify(dtcg, null, 2),
  'utf-8',
)

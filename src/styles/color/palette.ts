import { rampsContract, statusContract, themeContract } from './contract.css'

type Flatten<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : {
        [S in keyof T[K] & (string | number)]: S extends 'DEFAULT'
          ? K
          : `${K}-${S}`
      }[keyof T[K] & (string | number)]
}[keyof T & string]

const colors = { ...rampsContract, ...themeContract, ...statusContract }

export type PaletteColor = Flatten<typeof colors>

export const palette = Object.fromEntries(
  Object.entries(colors).flatMap(([role, shades]) =>
    typeof shades === 'string'
      ? [[role, shades]]
      : Object.entries(shades).map(([shade, v]) => [
          shade === 'DEFAULT' ? role : `${role}-${shade}`,
          v,
        ]),
  ),
) as Record<PaletteColor, string>

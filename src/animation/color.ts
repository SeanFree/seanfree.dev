import Color from 'colorjs.io'

type ThemeColorAs = 'hsl' | 'lch' | 'rgb'

export const readThemeColor = (
  name: string,
  as: ThemeColorAs = 'rgb',
): [number, number, number] => {
  const value = getComputedStyle(document.documentElement).getPropertyValue(
    name,
  )
  const color = new Color(value)

  let values: [number, number, number] = [0, 0, 0]

  switch (as) {
    case 'hsl':
      values = [...color.hsl.values()] as [number, number, number]
      break
    case 'lch':
      values = [...color.lch.values()] as [number, number, number]
      break
    case 'rgb':
      values = [...color.srgb.values()] as [number, number, number]
      break
    default:
      break
  }

  return values
}

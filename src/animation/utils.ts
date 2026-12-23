import Color from 'colorjs.io'

export const TAU = 2 * Math.PI

export const lerp = (a: number, b: number, t: number) => (1 - t) * a + t * b

export const fadeInOut = (time: number, value: number) => {
  const half: number = 0.5 * value
  return Math.abs(((time + half) % value) - half) / half
}

export const dist = (x1: number, y1: number, x2: number, y2: number) =>
  Math.hypot(x2 - x1, y2 - y1)

export const angle = (x1: number, y1: number, x2: number, y2: number) =>
  Math.atan2(y2 - y1, x2 - x1)

export const toRadians = (deg: number) => deg * (Math.PI / 180)

export const clamp = (n: number, min: number, max: number) =>
  Math.min(Math.max(n, min), max)

export const rand = (max: number) => Math.random() * max

export const randSigned = (max: number) => max - rand(2 * max)

export const randBetween = (min: number, max: number) => rand(max - min) + min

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
      values = [...color.p3.values()] as [number, number, number]
      break
    default:
      break
  }

  return values
}

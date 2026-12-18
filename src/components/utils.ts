import Color from 'colorjs.io'

export const readThemeColor = (name: string): [number, number, number] => {
  const value = getComputedStyle(document.documentElement).getPropertyValue(
    name,
  )

  return [...new Color(value).p3] as [number, number, number]
}

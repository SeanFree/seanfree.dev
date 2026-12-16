export const breakpoints = {
  sm: '40em',
  md: '48em',
  lg: '64em',
  xl: '80em',
  '2xl': '96em',
} as const

export const minWidth = {
  sm: `screen and (width >= ${breakpoints.sm})`,
  md: `screen and (width >= ${breakpoints.md})`,
  lg: `screen and (width >= ${breakpoints.lg})`,
  xl: `screen and (width >= ${breakpoints.xl})`,
  '2xl': `screen and (width >= ${breakpoints['2xl']})`,
} as const

export const maxWidth = {
  sm: `screen and (width < ${breakpoints.sm})`,
  md: `screen and (width < ${breakpoints.md})`,
  lg: `screen and (width < ${breakpoints.lg})`,
  xl: `screen and (width < ${breakpoints.xl})`,
  '2xl': `screen and (width < ${breakpoints['2xl']})`,
} as const

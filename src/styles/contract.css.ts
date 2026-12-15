import { createGlobalThemeContract } from '@vanilla-extract/css'

const shades = {
  softest: null,
  softer: null,
  soft: null,
  DEFAULT: null,
  strong: null,
  stronger: null,
  strongest: null,
}

export const contract = createGlobalThemeContract(
  {
    color: {
      contrast: null,
      ground: null,
      primary: shades,
      secondary: shades,
      neutral: shades,
      info: shades,
      danger: shades,
      warning: shades,
      success: shades,
    },
    font: {
      display: null,
      sans: null,
      mono: null,
      wildcard: null,
    },
    gutter: {
      xs: null,
      sm: null,
      md: null,
      lg: null,
      xl: null,
    },
    motion: {
      faster: null,
      fast: null,
      base: null,
      slow: null,
      slower: null,
    },
  },
  (_, path) => path.filter((p) => p !== 'DEFAULT').join('-'),
)

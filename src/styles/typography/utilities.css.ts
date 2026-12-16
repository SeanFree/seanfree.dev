import { type GlobalStyleRule } from '@vanilla-extract/css'
import { globalUtility } from '../utils'
import { typographyContract } from './contract.css'
import { minWidth } from '../media'

globalUtility('.font-display', {
  fontFamily: typographyContract.font.display,
})

globalUtility('.font-sans', {
  fontFamily: typographyContract.font.sans,
})

globalUtility('.font-mono', {
  fontFamily: typographyContract.font.mono,
})

globalUtility('.font-wildcard', {
  fontFamily: typographyContract.font.wildcard,
})

const headingBase: GlobalStyleRule = {
  fontFamily: typographyContract.font.display,
  fontWeight: 600,
}

globalUtility('.heading-display-lg', {
  ...headingBase,
  fontSize: typographyContract.font.size['4xl'],
  '@media': {
    [minWidth.md]: {
      fontSize: typographyContract.font.size['5xl'],
    },
  },
})

globalUtility('.heading-display', {
  ...headingBase,
  fontSize: typographyContract.font.size['3xl'],
  '@media': {
    [minWidth.md]: {
      fontSize: typographyContract.font.size['4xl'],
    },
  },
})

globalUtility('.heading-xl', {
  ...headingBase,
  fontSize: typographyContract.font.size['2xl'],
  '@media': {
    [minWidth.md]: {
      fontSize: typographyContract.font.size['3xl'],
    },
  },
})

globalUtility('.heading-lg', {
  ...headingBase,
  fontSize: typographyContract.font.size['xl'],
  '@media': {
    [minWidth.md]: {
      fontSize: typographyContract.font.size['2xl'],
    },
  },
})

globalUtility('.heading-md', {
  ...headingBase,
  fontSize: typographyContract.font.size['lg'],
  '@media': {
    [minWidth.md]: {
      fontSize: typographyContract.font.size['xl'],
    },
  },
})

globalUtility('.heading-sm', {
  ...headingBase,
  fontSize: typographyContract.font.size['md'],
  '@media': {
    [minWidth.md]: {
      fontSize: typographyContract.font.size['lg'],
    },
  },
})

globalUtility('.heading-xs', {
  ...headingBase,
  fontSize: typographyContract.font.size['sm'],
  '@media': {
    [minWidth.md]: {
      fontSize: typographyContract.font.size['md'],
    },
  },
})

globalUtility('.heading-2xs', {
  ...headingBase,
  fontSize: typographyContract.font.size['xs'],
  '@media': {
    [minWidth.md]: {
      fontSize: typographyContract.font.size['sm'],
    },
  },
})

const whitespaceTypes = ['normal', 'nowrap', 'pre-wrap'] as const

for (const whitespaceType of whitespaceTypes) {
  globalUtility(`.whitespace-${whitespaceType}`, {
    whiteSpace: whitespaceType,
  })
}

import { globalLayer } from '@vanilla-extract/css'

export const cui = globalLayer('cui')
export const tokens = globalLayer({ parent: cui }, 'tokens')
export const base = globalLayer({ parent: cui }, 'base')
export const components = globalLayer({ parent: cui }, 'components')
export const utilities = globalLayer({ parent: cui }, 'utilities')

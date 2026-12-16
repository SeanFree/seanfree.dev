import { globalUtility } from '../utils'

const displayTypes = [
  'block',
  'flex',
  'grid',
  'inline',
  'inline-block',
  'inline-flex',
  'inline-grid',
] as const

for (const displayType of displayTypes) {
  globalUtility(`.${displayType}`, {
    display: displayType,
  })
}

globalUtility('.hidden', {
  display: 'none',
})

globalUtility('.flex-col', {
  flexDirection: 'column',
})
globalUtility('.flex-col-reverse', {
  flexDirection: 'column-reverse',
})
globalUtility('.flex-row', {
  flexDirection: 'row',
})
globalUtility('.flex-row-reverse', {
  flexDirection: 'row-reverse',
})

globalUtility('.items-center', {
  alignItems: 'center',
})
globalUtility('.items-end', {
  alignItems: 'flex-end',
})
globalUtility('.items-start', {
  alignItems: 'flex-start',
})

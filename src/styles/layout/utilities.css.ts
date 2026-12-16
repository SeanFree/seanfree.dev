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

const positionTypes = ['absolute', 'fixed', 'relative', 'static'] as const

for (const positionType of positionTypes) {
  globalUtility(`.${positionType}`, {
    position: positionType,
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

globalUtility('.grow', {
  flexGrow: 1,
})
globalUtility('.shrink', {
  flexShrink: 1,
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

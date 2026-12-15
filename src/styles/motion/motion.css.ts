import { createGlobalTheme } from '@vanilla-extract/css'
import { tokens } from '../layers.css'
import { motionContract } from './contract.css'

createGlobalTheme(':root', motionContract, {
  '@layer': tokens,
  'animation-duration': {
    faster: '500ms',
    fast: '750ms',
    base: '1s',
    slow: '2s',
    slower: '3s',
  },
  'transition-duration': {
    faster: '100ms',
    fast: '200ms',
    base: '300ms',
    slow: '400ms',
    slower: '500ms',
  },
})

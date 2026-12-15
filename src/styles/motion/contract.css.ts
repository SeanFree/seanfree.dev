import { createGlobalThemeContract } from '@vanilla-extract/css'

const motionSpeed = ['faster', 'fast', 'base', 'slow', 'slower'] as const

type MotionSpeed = (typeof motionSpeed)[number]
type MotionContract = Record<MotionSpeed, string>

const toMotionContract = (name: string) =>
  Object.fromEntries(
    motionSpeed.map((speed) => [speed, `${name}-duration-${speed}`]),
  ) as MotionContract

export const motionContract = createGlobalThemeContract({
  'animation-duration': toMotionContract('animation'),
  'transition-duration': toMotionContract('transition'),
})

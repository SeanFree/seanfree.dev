<script setup lang="ts">
import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import Icon from '@/components/ui/Icon/Icon.vue'

const cubeCount = 10
const baseSize = 120
const sizeStep = 12
const baseDuration = 36
const durationOffset = 13

const cubeFaceStyle = [
  'absolute box-border transform-3d size-full',
  'border border-secondary-strong',
  'shadow-[0_0_6px_var(--color-secondary-strong),inset_0_0_6px_var(--color-secondary-strong)]',
]

const faceRotations = [
  'rotateY(0deg)',
  'rotateY(180deg)',
  'rotateY(90deg)',
  'rotateY(-90deg)',
  'rotateX(90deg)',
  'rotateX(-90deg)',
]

type Face = {
  transform: string
}

type Cube = {
  faces: Face[]
  style: {
    '--cube-duration': string
    height: string
    width: string
  }
}

const cubes: Cube[] = Array.from({ length: cubeCount }, (_, i) => {
  const size = baseSize - i * sizeStep
  const center = size * 0.5
  const duration = baseDuration / (durationOffset - i)

  return {
    faces: faceRotations.map((rotation) => ({
      transform: `${rotation} translateZ(${center}px)`,
    })),
    style: {
      '--cube-duration': `${duration}s`,
      height: `${size}px`,
      width: `${size}px`,
    },
  }
})
</script>

<template>
  <div class="border-2 border-secondary-strong">
    <div
      aria-hidden="true"
      class="relative size-56 overflow-hidden graph-paper-primary"
    >
      <div
        v-for="(cube, i) in cubes"
        :key="i"
        class="cube absolute inset-0 m-auto transform-3d
          motion-reduce:animate-none"
        :style="cube.style"
      >
        <div
          v-for="(face, j) in cube.faces"
          :key="j"
          :class="cubeFaceStyle"
          :style="face"
        />
      </div>
    </div>
    <div
      class="flex items-center justify-between gap-2 border-t-2
        border-t-secondary-strong bg-neutral-softer p-2"
    >
      <div class="flex items-center gap-2">
        <Icon class="text-primary-strong" name="star" />
        <ConsoleLabel variant="comment">CUBOID</ConsoleLabel>
      </div>
      <span class="font-mono text-sm text-contrast">[css]</span>
    </div>
  </div>
</template>

<style>
.cube {
  animation: cube-spin var(--cube-duration) linear infinite;
  transform: rotateX(-35deg) rotateY(45deg);
}

@keyframes cube-spin {
  to {
    transform: rotateX(-35deg) rotateY(405deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cube {
    animation: none;
  }
}
</style>

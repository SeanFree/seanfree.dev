<script setup lang="ts">
import PatternSpecimen from '../components/PatternSpecimen.vue'

const patterns = [
  {
    className: 'hazard-tape',
    description: 'Diagonal stripes for dividers, warnings and unfinished work.',
    samples: [
      'hazard-tape',
      'hazard-tape-danger',
      'hazard-tape-secondary-strong [--stripes-bg:var(--color-surface)]',
    ],
  },
  {
    className: 'checkerboard',
    description: 'Alternating squares.',
    samples: [
      'checkerboard',
      'checkerboard-primary',
      'checkerboard-secondary [--checker-size:16px]',
    ],
  },
  {
    className: 'scanlines',
    description: 'Thin horizontal lines, used behind dialogs.',
    samples: [
      'scanlines',
      'scanlines-primary',
      'scanlines-secondary [--scanline-gap:8px]',
    ],
  },
  {
    className: 'blueprint',
    description: 'An even grid.',
    samples: [
      'blueprint',
      'blueprint-primary',
      'blueprint-secondary [--grid-size:32px]',
    ],
  },
  {
    className: 'graph-paper',
    description: 'A fine grid with heavier major lines.',
    samples: [
      'graph-paper',
      'graph-paper-primary',
      'graph-paper-secondary [--grid-major:2]',
    ],
  },
  {
    className: 'dot-matrix',
    description: 'A dot grid with larger major dots, used behind specimens.',
    samples: [
      'dot-matrix',
      'dot-matrix-primary',
      'dot-matrix-secondary [--dot-size:8px]',
    ],
  },
]
</script>

<template>
  <section class="flex flex-col gap-2">
    <h3 class="heading-xl tracking-wider text-contrast">PATTERNS</h3>
    <p class="text-lg text-contrast">
      CSS background utilities. Add any color name to recolor one, or set its
      custom properties to adjust it.
    </p>
    <PatternSpecimen
      v-for="pattern in patterns"
      :key="pattern.className"
      v-bind="pattern"
      class="mb-4 md:mb-8"
    />
  </section>
</template>

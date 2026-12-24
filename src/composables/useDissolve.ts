import { useElementSize } from '@vueuse/core'
import {
  computed,
  onBeforeUnmount,
  onMounted,
  type Ref,
  shallowRef,
  watch,
} from 'vue'

import { readThemeColor } from '@/animation/color'
import { ShaderProgram } from '@/animation/ShaderProgram'
import { lerp } from '@/animation/utils'
import dissolveFrag from '@/shaders/dissolve.frag'
import vert from '@/shaders/main.vert'

const cellSize = 8

export const useDissolve = (
  canvas: Readonly<Ref<HTMLCanvasElement | null>>,
  container: Readonly<Ref<HTMLElement | null>>,
  initialCoverage: 0 | 1 = 0,
) => {
  const { height, width } = useElementSize(container)
  const cols = computed(() => Math.ceil(width.value / cellSize))
  const rows = computed(() => Math.ceil(height.value / cellSize))
  const canvasStyle = computed(() => ({
    height: `${rows.value * cellSize}px`,
    width: `${cols.value * cellSize}px`,
  }))
  const isSupported = shallowRef(true)

  let program: ShaderProgram | undefined
  let coverage: number = initialCoverage
  let frameId = 0
  let finishTween: (() => void) | undefined

  const tween = (duration: number, onUpdate?: (progress: number) => void) => {
    cancelAnimationFrame(frameId)
    finishTween?.()

    return new Promise<void>((resolve) => {
      const start = performance.now()

      finishTween = resolve

      const tick = () => {
        const progress = Math.min((performance.now() - start) / duration, 1)

        onUpdate?.(progress)

        if (progress < 1) frameId = requestAnimationFrame(tick)
        else resolve()
      }

      frameId = requestAnimationFrame(tick)
    })
  }

  const dissolveTo = (target: 0 | 1, duration: number) => {
    const from = coverage

    return tween(duration, (progress) => {
      coverage = lerp(from, target, progress)
      program?.setUniform('uCoverage', coverage)
      program?.render()
    })
  }

  const cover = (color: string, duration: number) => {
    program?.setUniform('uColor', readThemeColor(color))
    program?.setUniform('uFlip', 0)

    return dissolveTo(1, duration)
  }

  const clear = (duration: number, flip = true) => {
    program?.setUniform('uFlip', flip ? 1 : 0)

    return dissolveTo(0, duration)
  }

  watch([cols, rows], () => program?.resize(cols.value, rows.value))

  onMounted(() => {
    try {
      program = new ShaderProgram({
        animate: false,
        canvas: canvas.value!,
        fragSource: dissolveFrag,
        height: rows.value,
        uniforms: {
          uColor: { type: '3fv', value: readThemeColor('--color-ground') },
          uCoverage: { type: '1f', value: initialCoverage },
          uFlip: { type: '1f', value: 0 },
        },
        vertSource: vert,
        width: cols.value,
      })
    } catch (e) {
      console.error(e)
      isSupported.value = false
    }
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(frameId)
    program?.destroy()
    program = undefined
  })

  return { canvasStyle, clear, cover, isSupported, tween }
}

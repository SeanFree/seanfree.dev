import type {
  ShaderProgramAttributes,
  ShaderProgramCreateResult,
  ShaderProgramParams,
  ShaderProgramUniform,
  ShaderProgramUniforms,
} from '@/types'

const BUILTIN_UNIFORMS: ShaderProgramUniforms = {
  uResolution: {
    type: '2fv',
    value: [500, 500],
  },
  uTime: {
    type: '1f',
    value: 0,
  },
}

export class ShaderProgram {
  private currentFrame: number
  private time: number

  readonly canvas: HTMLCanvasElement | OffscreenCanvas
  readonly program: WebGLProgram
  readonly attributes: ShaderProgramAttributes
  readonly width: number
  readonly height: number
  readonly gl: WebGL2RenderingContext
  readonly uniforms: ShaderProgramUniforms

  constructor({
    animate = true,
    canvas,
    fragSource,
    height = 500,
    image,
    uniforms = {},
    vertSource,
    width = 500,
  }: ShaderProgramParams) {
    this.width = width
    this.height = height

    this.attributes = {}
    this.currentFrame = 0
    this.time = 0
    this.uniforms = {}

    this.canvas = canvas

    const gl = this.canvas.getContext('webgl2')
    if (!(gl instanceof WebGL2RenderingContext)) {
      throw new Error(
        '[ShaderProgram] Failed to initialize WebGL2RenderingContext',
      )
    }

    this.gl = gl

    const { program } = this.createProgram(this.gl, vertSource, fragSource)

    this.program = program

    this.initPosition()

    if (image) this.texture(image)

    this.addUniforms(BUILTIN_UNIFORMS)
    this.addUniforms(uniforms)

    this.resize(width, height)
    this.setUniform('uResolution', [width, height])

    if (animate) this.animate()
  }

  createShader(
    gl: WebGL2RenderingContext,
    type:
      | WebGL2RenderingContext['FRAGMENT_SHADER']
      | WebGL2RenderingContext['VERTEX_SHADER'],
    source: string,
  ): WebGLShader {
    const shader = gl.createShader(type)
    if (!shader) throw new Error('[ShaderProgram] Failed to create shader')

    gl.shaderSource(shader, source)
    gl.compileShader(shader)

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader)
      gl.deleteShader(shader)

      throw new Error(`[ShaderProgram] Failed to compile shader: ${log}`)
    }

    return shader
  }

  createProgram(
    gl: WebGL2RenderingContext,
    vs: string,
    fs: string,
  ): ShaderProgramCreateResult {
    const program = this.gl.createProgram()
    if (!program) throw new Error('[ShaderProgram] Failed to create program')

    const vert = this.createShader(gl, gl.VERTEX_SHADER, vs)
    const frag = this.createShader(gl, gl.FRAGMENT_SHADER, fs)

    gl.attachShader(program, vert)
    gl.attachShader(program, frag)
    gl.linkProgram(program)

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(program)

      gl.deleteProgram(program)
      gl.deleteShader(vert)
      gl.deleteShader(frag)

      throw new Error(`[ShaderProgram] Failed to link program: ${log}`)
    }

    gl.useProgram(program)

    return {
      frag,
      program,
      vert,
    }
  }

  initPosition(): void {
    const location = this.gl.getAttribLocation(this.program, 'aPosition')
    const buffer = this.gl.createBuffer()
    const vertexSize = 2
    const positions = new Float32Array([1, 1, -1, 1, 1, -1, -1, -1])

    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, buffer)
    this.gl.bufferData(
      this.gl.ARRAY_BUFFER,
      new Float32Array(positions),
      this.gl.STATIC_DRAW,
    )
    this.gl.enableVertexAttribArray(location)
    this.gl.vertexAttribPointer(
      location,
      vertexSize,
      this.gl.FLOAT,
      false,
      0,
      0,
    )

    this.attributes.aPosition = {
      buffer,
      location,
    }
  }

  texture(image: TexImageSource): void {
    const { gl } = this

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)

    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR,
    )

    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  }

  addUniform(
    name: string,
    type: ShaderProgramUniform['type'],
    value?: ShaderProgramUniform['value'],
  ): void {
    const location = this.gl.getUniformLocation(
      this.program,
      name,
    ) as WebGLUniformLocation

    this.uniforms[name] = {
      location,
      type,
      value,
    }

    if (value) {
      this.setUniform(name, value)
    }
  }

  addUniforms(uniforms: ShaderProgramUniforms): void {
    for (const name in uniforms) {
      const { type, value } = uniforms[name]!

      this.addUniform(name, type, value)
    }
  }

  setUniform(name: string, value: ShaderProgramUniform['value']): void {
    const { location, type } = this.uniforms[name]!

    this[`uniform${type}`](location!, value as never)

    this.uniforms[name]!.value = value as never
  }

  uniform1f(location: WebGLUniformLocation, value: number): void {
    this.gl.uniform1f(location, value)
  }

  uniform1fv(location: WebGLUniformLocation, value: [number]): void {
    this.gl.uniform1fv(location, value)
  }

  uniform1i(location: WebGLUniformLocation, value: number): void {
    this.gl.uniform1i(location, value)
  }

  uniform1iv(location: WebGLUniformLocation, value: [number]): void {
    this.gl.uniform1iv(location, value)
  }

  uniform2f(location: WebGLUniformLocation, value: [number, number]): void {
    this.gl.uniform2f(location, ...value)
  }

  uniform2fv(location: WebGLUniformLocation, value: [number, number]): void {
    this.gl.uniform2fv(location, value)
  }

  uniform2i(location: WebGLUniformLocation, value: [number, number]): void {
    this.gl.uniform2i(location, ...value)
  }

  uniform2iv(location: WebGLUniformLocation, value: [number, number]): void {
    this.gl.uniform2iv(location, value)
  }

  uniform3f(
    location: WebGLUniformLocation,
    value: [number, number, number],
  ): void {
    this.gl.uniform3f(location, ...value)
  }

  uniform3fv(
    location: WebGLUniformLocation,
    value: [number, number, number],
  ): void {
    this.gl.uniform3fv(location, value)
  }

  uniform3i(
    location: WebGLUniformLocation,
    value: [number, number, number],
  ): void {
    this.gl.uniform3i(location, ...value)
  }

  uniform3iv(
    location: WebGLUniformLocation,
    value: [number, number, number],
  ): void {
    this.gl.uniform3iv(location, value)
  }

  uniform4f(
    location: WebGLUniformLocation,
    value: [number, number, number, number],
  ): void {
    this.gl.uniform4f(location, ...value)
  }

  uniform4fv(
    location: WebGLUniformLocation,
    value: [number, number, number, number],
  ): void {
    this.gl.uniform4fv(location, value)
  }

  uniform4i(
    location: WebGLUniformLocation,
    value: [number, number, number, number],
  ): void {
    this.gl.uniform4i(location, ...value)
  }

  uniform4iv(
    location: WebGLUniformLocation,
    value: [number, number, number, number],
  ): void {
    this.gl.uniform4iv(location, value)
  }

  private animate = (): void => {
    this.currentFrame = requestAnimationFrame(this.animate)

    this.render()
  }

  stop(): void {
    if (this.currentFrame) {
      cancelAnimationFrame(this.currentFrame)

      this.currentFrame = 0
    }
  }

  destroy(): void {
    this.stop()

    this.gl.deleteProgram(this.program)
    this.gl.getExtension('WEBGL_lose_context')?.loseContext()
  }

  render() {
    try {
      this.time++
      this.setUniform('uTime', this.time)

      this.gl.clearColor(0, 0, 0, 1)
      this.gl.clear(this.gl.COLOR_BUFFER_BIT)
      this.gl.drawArrays(this.gl.TRIANGLE_STRIP, 0, 4)
    } catch (e) {
      console.error(e)

      this.stop()
    }
  }

  resize(width: number, height: number): void {
    this.canvas.width = width
    this.canvas.height = height

    this.setUniform('uResolution', [this.canvas.width, this.canvas.height])
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height)

    this.render()
  }
}

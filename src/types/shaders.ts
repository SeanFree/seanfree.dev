import type { ValueOf } from './utils'

export interface ShaderProgramAttribute {
  buffer: WebGLBuffer
  location: number
}

export interface ShaderProgramAttributes {
  [name: string]: ShaderProgramAttribute
}

export interface ShaderProgramUniformType {
  '1f': number
  '1fv': [number]
  '1i': number
  '1iv': [number]
  '2f': [number, number]
  '2fv': [number, number]
  '2i': [number, number]
  '2iv': [number, number]
  '3f': [number, number, number]
  '3fv': [number, number, number]
  '3i': [number, number, number]
  '3iv': [number, number, number]
  '4f': [number, number, number, number]
  '4fv': [number, number, number, number]
  '4i': [number, number, number, number]
  '4iv': [number, number, number, number]
}

export interface ShaderProgramUniform {
  location?: WebGLUniformLocation
  type: keyof ShaderProgramUniformType
  value?: ValueOf<ShaderProgramUniformType>
}

export interface ShaderProgramUniforms {
  [name: string]: ShaderProgramUniform
}

export interface ShaderProgramCreateResult {
  frag: WebGLShader
  program: WebGLProgram
  vert: WebGLShader
}

export interface ShaderProgramParams {
  animate?: boolean
  canvas: HTMLCanvasElement | OffscreenCanvas
  fragSource: string
  height?: number
  image?: TexImageSource
  uniforms?: ShaderProgramUniforms
  vertSource: string
  width?: number
}

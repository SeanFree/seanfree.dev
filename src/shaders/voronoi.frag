#version 300 es

precision highp float;
precision mediump int;

uniform float uTime;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;

#include "./cellnoise.glsl"
#include "./dither.glsl"

out vec4 fragColor;

const float cellSize = 128.0;

void main() {
  vec2 p = gl_FragCoord.xy / cellSize;
  Cell cell = cellnoise(p, uTime / 512.0);
  float edge = dither(ivec2(gl_FragCoord.xy), 4);
  float x = clamp(cell.d1 / 0.75, 0.0, 1.0);
  float s = step(edge, x);

  fragColor = vec4(mix(uColorPrimary, uColorSecondary, s), 1.0);
}

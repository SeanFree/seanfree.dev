#version 300 es

precision highp float;
precision mediump int;

uniform float uTime;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;

#include "./cellnoise.glsl"
#include "./dither.glsl"

out vec4 fragColor;

const float cellSize = 128.0f;
const float lineWidth = 2.0f; // px

void main() {
  vec2 p = gl_FragCoord.xy / cellSize;
  Cell cell = cellnoise(p, uTime / 512.0f);

  float border = cell.d2 - cell.d1;
  float line = 1.0f - step(lineWidth / cellSize, border);

  float threshold = dither(ivec2(gl_FragCoord.xy), 4);
  float shade = step(threshold, clamp(cell.d1 * 0.6f, 0.0f, 1.0f));

  float lit = max(line, shade);

  fragColor = vec4(mix(uColorSecondary, uColorPrimary, lit), 1.0f);
}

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
  float t = uTime / 512.0f;
  Cell cell = cellnoise(p, t);

  // exact border distance: constant line width, no flaring when points get close
  float border = cellEdge(p, t);
  float line = 1.0f - step(0.5f * lineWidth / cellSize, border);

  float threshold = dither(ivec2(gl_FragCoord.xy), 4);
  float shade = step(threshold, clamp(cell.d1 * 0.6f, 0.0f, 1.0f));

  float lit = max(line, shade);

  fragColor = vec4(mix(uColorSecondary, uColorPrimary, lit), 1.0f);
}

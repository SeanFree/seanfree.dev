#version 300 es

precision highp float;
precision mediump int;

uniform float uTime;
uniform vec3 uColorBase;
uniform vec3 uColorLine;
uniform vec3 uColorIndex;
uniform vec2 uSeed;

#include "./psrdnoise.glsl"

out vec4 fragColor;

const float levels = 18.0;
const float indexInterval = 5.0;

void main() {
  vec2 pos = gl_FragCoord.xy / 2048.0 + uSeed;
  float a = uTime * 0.0002;
  float n = 0.0;
  vec3 g;
  vec3 gsum = vec3(0.0);

  for (float i = 1.0; i <= 6.0; i++) {
    vec3 p = vec3(pos * i * 2.0, i * 7.0) + gsum * 0.1;
    n += psrdnoise(p, vec3(0.0), a * i, g) / (i * i);
    gsum += g / i;
  }

  float height = n * levels;
  float level = floor(height + 0.5);
  float dist = abs(height - level) / max(fwidth(height), 0.0001);

  float isIndex = 1.0 - step(0.5, mod(level, indexInterval));
  float width = mix(0.5, 1.0, isIndex);
  float line = 1.0 - smoothstep(width - 0.5, width + 0.5, dist);
  vec3 lineColor = mix(uColorLine, uColorIndex, isIndex);

  fragColor = vec4(mix(uColorBase, lineColor, line), 1.0);
}

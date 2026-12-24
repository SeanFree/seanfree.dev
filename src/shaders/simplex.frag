#version 300 es

precision highp float;
precision mediump int;

uniform float uTime;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform vec2 uSeed;

#include "./psrdnoise.glsl"
#include "./dither.glsl"

out vec4 fragColor;

void main() {
  vec2 pos = gl_FragCoord.xy / 2048.0f + uSeed;
  float a = uTime * 0.0002f;
  float n = 0.0f;
  vec3 g;
  vec3 gsum = vec3(0.0f);

  for (float i = 1.0f; i <= 4.0f; i++) {
    vec3 p = vec3(pos * i * 2.0f, i * 7.0f) + gsum * 0.15f;
    n += psrdnoise(p, vec3(0.0f), a * i, g) / i;
    gsum += g / i;
  }

  float b = mod(floor(n * 6.0f), 2.0f);
  float d = dither(ivec2(gl_FragCoord.xy), 4);
  float s = step(d, 1.0f - abs(sin(1.0f - n * 2.0f)));
  vec3 color = mix(uColorSecondary, uColorPrimary, b) * s;

  fragColor = vec4(color, 1.0f);
}

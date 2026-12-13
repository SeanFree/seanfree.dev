#version 300 es

precision highp float;
precision mediump int;

uniform float uTime;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;

#include "./psrdnoise.glsl"
#include "./dither.glsl"

out vec4 fragColor;

void main() {
  vec2 pos = gl_FragCoord.xy / 2048.0;
  float a = uTime * 0.0002;
  float n = 0.0;
  vec3 g;
  vec3 gsum = vec3(0.0);

  for (float i = 1.0; i <= 4.0; i++) {
    vec3 p = vec3(pos * i * 2.0, i * 7.0) + gsum * 0.15;
    n += psrdnoise(p, vec3(0.0), a * i, g) / i;
    gsum += g / i;
  }

  float b = mod(floor(n * 6.0), 2.0);
  float d = dither(ivec2(gl_FragCoord.xy), 4);
  float s = step(d, 1.0 - abs(sin(1.0 - n * 2.0)));
  vec3 color = mix(uColorSecondary, uColorPrimary, b) * s;

  fragColor = vec4(color, 1.0);
}

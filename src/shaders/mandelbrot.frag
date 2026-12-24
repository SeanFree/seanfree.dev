#version 300 es

precision highp float;

uniform vec2 uResolution;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;

#include "./dither.glsl"

out vec4 fragColor;

const vec2 c = vec2(-1.281, 0.061);
const vec2 center = vec2(-1.25, 0.0);
const float scale = 0.5;

float mandelbrot(vec2 c) {
  float m = 0.0;
  float zz = 0.0;
  vec2 z = vec2(0.0);

  for (float i = 0.0; i < 512.0; i += 1.0) {
    z = vec2(z.x * z.x - z.y * z.y, z.x * z.y * 2.0) + c;
    zz = dot(z, z);

    if (zz > 256.0) {
      return m;
    }

    m = i;
  }

  return 0.0;
}

void main() {
  vec2 uv =
    (2.0 * gl_FragCoord.xy - uResolution) / min(uResolution.x, uResolution.y);
  uv = vec2(-uv.y, uv.x);
  vec2 p = center + scale * uv;

  float j = mandelbrot(p);

  vec3 color = vec3(0.0);

  color = mix(color, vec3(sin(j * 0.0289)), cos(j * 0.0378));
  color = mix(color, uColorPrimary, length(color));
  color = mix(color, uColorSecondary, sin(j * 0.294));

  float levels = 4.0;
  float d = dither(ivec2(gl_FragCoord.xy), 4);
  color = floor(clamp(color, 0.0, 1.0) * levels + d) / levels;

  fragColor = vec4(color, 1.0);
}

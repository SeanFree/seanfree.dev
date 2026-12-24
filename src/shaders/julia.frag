#version 300 es

precision highp float;

uniform vec2 uResolution;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;

#include "./dither.glsl"

out vec4 fragColor;

const vec2 c = vec2(-1.281, 0.061);
const vec2 center = vec2(0.0);
const float scale = 1.2;

float julia(vec2 c, vec2 z) {
  float j = 0.0;
  float zz = 0.0;

  for (float i = 0.0; i < 512.0; i += 1.0) {
    z = vec2(z.x * z.x - z.y * z.y, z.x * z.y * 2.0) + c;
    zz = dot(z, z);

    if (zz > 256.0) {
      return j;
    }

    j += 1.0;
  }

  return 0.0;
}

void main() {
  vec2 uv = (2.0 * gl_FragCoord.xy - uResolution) / uResolution.y;
  uv = vec2(-uv.y, uv.x);
  vec2 z = center + scale * uv;

  float j = julia(c, z);

  vec3 color = vec3(0.0);

  color = mix(color, vec3(sin(j * 0.0289)), cos(j * 0.0378));
  color = mix(color, uColorSecondary, length(color));
  color = mix(color, uColorPrimary, sin(j * 0.294));

  float levels = 4.0;
  float d = dither(ivec2(gl_FragCoord.xy), 4);
  color = floor(clamp(color, 0.0, 1.0) * levels + d) / levels;

  fragColor = vec4(color, 1.0);
}

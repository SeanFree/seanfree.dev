#version 300 es

precision highp float;

uniform vec2 uResolution;
uniform vec3 uColor;
uniform float uCoverage;
uniform float uFlip;

#include "./dither.glsl"

out vec4 fragColor;

void main() {
  float y = gl_FragCoord.y / uResolution.y;
  float edge = mix(y, 1.0 - y, uFlip);
  float threshold = mix(dither(ivec2(gl_FragCoord.xy), 8), edge, 0.5);
  float alpha = 1.0 - step(uCoverage, threshold);

  fragColor = vec4(uColor * alpha, alpha);
}

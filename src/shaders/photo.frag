# version 300 es

precision highp float;

uniform vec2 uResolution;
uniform sampler2D uImage;
uniform vec3 uColorHighlight;

#include "./dither.glsl"

out vec4 fragColor;

const float shadowLift = 0.6;

void main() {
  vec2 size = vec2(textureSize(uImage, 0));
  float canvasAspect = uResolution.x / uResolution.y;
  float imageAspect = size.x / size.y;

  vec2 cover = min(
    vec2(canvasAspect / imageAspect, imageAspect / canvasAspect),
    1.0
  );
  vec2 uv = (gl_FragCoord.xy / uResolution - 0.5) * cover + 0.5;

  vec3 rgb = texture(uImage, uv).rgb;
  float luma = pow(dot(rgb, vec3(0.2, 0.2, 0.2)), shadowLift);

  float threshold = dither(ivec2(gl_FragCoord.xy), 8) + 0.03125;
  vec3 color = mix(rgb, uColorHighlight, step(threshold, luma));

  fragColor = vec4(color, 1.0);
}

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

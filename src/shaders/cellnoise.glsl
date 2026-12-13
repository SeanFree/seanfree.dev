// based on https://thebookofshaders.com/12/

struct Cell {
  float d1; // distance to nearest point
  float d2; // distance to second nearest point
  vec2 nPos; // nearest cell coords
};

vec2 randomHash2(vec2 p) {
  return fract(
    sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) *
      43758.5453
  );
}

Cell cellnoise(vec2 p, float time) {
  Cell c = Cell(8., 8., vec2(0.));
  vec2 cell = floor(p);
  vec2 local = fract(p);

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offset = vec2(x, y);
      vec2 h = randomHash2(cell + offset);
      vec2 point = .5 + .5 * sin(time + 6.2831 * h);
      float d = length(offset + point - local);

      if (d < c.d1) {
        c.d2 = c.d1;
        c.d1 = d;
        c.nPos = cell + offset;
      } else if (d < c.d2) {
        c.d2 = d;
      }
    }
  }

  return c;
}

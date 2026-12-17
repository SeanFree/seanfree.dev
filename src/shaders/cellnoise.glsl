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

// animated feature point inside a cell, in [0, 1]
vec2 cellPoint(vec2 cell, float time) {
  return 0.5 + 0.5 * sin(time + 6.2831 * randomHash2(cell));
}

Cell cellnoise(vec2 p, float time) {
  Cell c = Cell(8.0, 8.0, vec2(0.0));
  vec2 cell = floor(p);
  vec2 local = fract(p);

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offset = vec2(x, y);
      vec2 point = cellPoint(cell + offset, time);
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

// exact distance to the nearest cell border, in cell units
// based on https://iquilezles.org/articles/voronoilines/
float cellEdge(vec2 p, float time) {
  vec2 cell = floor(p);
  vec2 local = fract(p);

  // pass 1: nearest point
  vec2 nearOffset = vec2(0.0);
  vec2 nearVec = vec2(0.0);
  float nearDist = 8.0;

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offset = vec2(x, y);
      vec2 r = offset + cellPoint(cell + offset, time) - local;
      float d = dot(r, r);

      if (d < nearDist) {
        nearDist = d;
        nearVec = r;
        nearOffset = offset;
      }
    }
  }

  // pass 2: distance to the bisector between the nearest point and each neighbor
  float edge = 8.0;

  for (int y = -2; y <= 2; y++) {
    for (int x = -2; x <= 2; x++) {
      vec2 offset = nearOffset + vec2(x, y);
      vec2 r = offset + cellPoint(cell + offset, time) - local;
      vec2 diff = r - nearVec;

      if (dot(diff, diff) > 1e-5) {
        edge = min(edge, dot(0.5 * (nearVec + r), normalize(diff)));
      }
    }
  }

  return edge;
}

export function km([a, b], [c, d]) {
  const r = Math.PI / 180;
  const h = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

// Distance along the polyline from its start to each point.
export const marks = (pts) => pts.reduce((acc, p, i) => [...acc, i ? acc[i - 1] + km(pts[i - 1], p) : 0], []);

export function pointAt(pts, dist) {
  const m = marks(pts);
  const i = m.findIndex((x) => x >= dist);
  if (i <= 0) return i === 0 ? pts[0] : pts[pts.length - 1];
  const f = (dist - m[i - 1]) / (m[i] - m[i - 1]);
  return [0, 1].map((k) => pts[i - 1][k] + (pts[i][k] - pts[i - 1][k]) * f);
}

export const SPEED_KMH = 22;
export const minutes = (dist) => Math.max(1, Math.round((dist / SPEED_KMH) * 60));

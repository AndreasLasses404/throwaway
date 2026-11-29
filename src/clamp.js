export function clamp(x, lo, hi) {
  return Math.min(Math.max(x, lo), hi);
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

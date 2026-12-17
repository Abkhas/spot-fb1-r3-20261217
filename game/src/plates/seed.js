// Deterministic per-plate seed: the same plate index always yields the same chart.
export function plateSeed(index) {
  return (0x9e3779b1 ^ Math.imul(index + 1, 0x85ebca6b)) >>> 0;
}

/** Small deterministic PRNG — same seed, same series, on server and client. */
export function mulberry32(seed: number): () => number {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function gaussian(random: () => number): number {
  const u = random() || 1e-9;
  const v = random() || 1e-9;
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/** One trading day of geometric Brownian motion at 8% drift and 20% volatility. */
export function dailyFactor(random: () => number) {
  const dt = 1 / 252;
  return Math.exp((0.08 - 0.2 ** 2 / 2) * dt + 0.2 * Math.sqrt(dt) * gaussian(random));
}

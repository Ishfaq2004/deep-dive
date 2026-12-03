// mulberry32 seeded prng
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function chunkRng(seed, chunkIndex) {
  return mulberry32((seed ^ Math.imul(chunkIndex + 1, 0x9e3779b1)) >>> 0);
}

export const between = (rng, min, max) => min + rng() * (max - min);
export const intBetween = (rng, min, max) => Math.floor(between(rng, min, max + 1));
export const chance = (rng, p) => rng() < p;
export const pick = (rng, list) => list[Math.floor(rng() * list.length)];

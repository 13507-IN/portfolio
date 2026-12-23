// Deterministic hex terrain for the hero world. One tile = one StepClaim-style cell.
export const HEX_R = 0.5;
export const START_X = -13.5;
export const END_X = 14;
export const TRAIL_Y = 0.46;

const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const noise = (x, y) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = smooth(0, 1, x - xi);
  const v = smooth(0, 1, y - yi);
  return lerp(
    lerp(hash(xi, yi), hash(xi + 1, yi), u),
    lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u),
    v,
  );
};

export const trailZ = (x) => 1.5 + Math.sin(x * 0.42) * 0.85 + Math.sin(x * 0.95 + 1) * 0.3;
const riverX = (z) => -4.6 + Math.sin(z * 0.65) * 0.8;

export const LANDMARKS = [
  { id: 'campuskart', x: -8.6, dz: -1.7, labelY: 2.0 },
  { id: 'stepclaim', x: -1.4, dz: -1.7, labelY: 2.75 },
  { id: 'funfy', x: 4, dz: -1.8, labelY: 2.35 },
  { id: 'inceptiq', x: 9.4, dz: -1.9, labelY: 3.5 },
].map((mark) => ({ ...mark, z: trailZ(mark.x) + mark.dz, y: 0.5 }));

function build() {
  const tiles = [];
  const trees = [];
  const w = HEX_R * Math.sqrt(3);
  for (let r = -11; r <= 9; r += 1) {
    for (let q = -21; q <= 21; q += 1) {
      const x = w * (q + (r & 1 ? 0.5 : 0));
      const z = HEX_R * 1.5 * r;
      const rnd = hash(q + 50, r + 90);
      const d = Math.abs(z - trailZ(x));
      const nearMark = Math.min(...LANDMARKS.map((m) => Math.hypot(m.x - x, m.z - z)));

      const ridge = smooth(-2.2, -7, z) * (0.7 + 3.1 * smooth(-7, 12, x)) * (0.35 + noise(x * 0.42 + 9, z * 0.42) * 1.1);
      let h = 0.3 + noise(x * 0.3, z * 0.3) * 0.75 + ridge;
      h = lerp(0.42, h, smooth(0.6, 2, d));
      h = lerp(0.5, h, smooth(1, 2, nearMark));
      h = lerp(h, 0.24, smooth(3.3, 4.2, z));
      h = Math.round(h / 0.1) * 0.1;

      const trail = d < 0.42;
      const river = Math.abs(x - riverX(z)) < 0.85 && z > -6;
      const sea = z > 4.6 + noise(x * 0.35, 4) * 1.2;
      let kind = 'land';
      if (trail) kind = river ? 'bridge' : 'trail';
      else if (river || sea) kind = 'water';
      else if (z > 3.7 || Math.abs(x - riverX(z)) < 1.35) kind = 'sand';
      if (kind === 'water') h = 0.12;

      const claimable = kind !== 'water' && d < 1.15 + hash(q, r) * 0.55 && nearMark > 0.5;
      tiles.push({ x, z, h, kind, rnd, d, claimable });

      const density = 0.16 + smooth(-1, -5, z) * 0.36;
      if (kind === 'land' && d > 1.5 && h < 2.5 && nearMark > 1.7 && hash(r + 7, q + 31) < density) {
        trees.push({
          x: x + (rnd - 0.5) * 0.3,
          z: z + (hash(q, r + 5) - 0.5) * 0.3,
          y: h,
          s: 0.7 + hash(q + 3, r) * 0.65,
          round: hash(q + 11, r + 4) < smooth(-9, 3, x) * 0.75 + 0.15,
          rnd,
        });
      }
    }
  }
  return { tiles, trees };
}

export const { tiles, trees } = build();

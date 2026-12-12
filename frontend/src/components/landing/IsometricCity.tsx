import React, { useMemo } from 'react';

interface Face {
  points: string;
  fill: string;
}

const GRID = 17;
const HALF_TILE = 30;
const ORIGIN_X = 620;
const ORIGIN_Y = 70;
const WALL_UNIT = 24;

/** Deterministic pseudo-random generator so the city never re-shuffles between renders. */
const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const project = (x: number, y: number) => ({
  x: ORIGIN_X + (x - y) * HALF_TILE,
  y: ORIGIN_Y + (x + y) * HALF_TILE * 0.5,
});

const toPoints = (pts: { x: number; y: number }[]) =>
  pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

const buildFaces = (): Face[] => {
  const random = mulberry32(20260208);
  const faces: Face[] = [];

  const isRoad = (x: number, y: number) => x % 6 === 0 || y % 6 === 0;

  for (let depth = 0; depth < GRID * 2 - 1; depth += 1) {
    for (let x = 0; x < GRID; x += 1) {
      const y = depth - x;
      if (y < 0 || y >= GRID) continue;

      const a = project(x, y);
      const b = project(x + 1, y);
      const c = project(x + 1, y + 1);
      const d = project(x, y + 1);
      const tile = [a, b, c, d];

      const road = isRoad(x, y);
      const park = !road && random() < 0.13;
      const plaza = !road && !park && random() < 0.06;

      const ground = road
        ? `hsl(220, 30%, ${8 + random() * 3}%)`
        : park
          ? `hsl(${150 + random() * 20}, 42%, ${15 + random() * 4}%)`
          : plaza
            ? `hsl(196, 40%, ${19 + random() * 5}%)`
            : `hsl(${212 + random() * 12}, 24%, ${14 + random() * 4}%)`;

      faces.push({ points: toPoints(tile), fill: ground });

      if (road || park || random() < 0.42) continue;

      const inset = 0.14 + random() * 0.1;
      const height = (0.7 + random() * 3.1) * WALL_UNIT;

      const north = project(x + inset, y + inset);
      const east = project(x + 1 - inset, y + inset);
      const south = project(x + 1 - inset, y + 1 - inset);
      const west = project(x + inset, y + 1 - inset);

      const lift = (p: { x: number; y: number }) => ({ x: p.x, y: p.y - height });

      const topTone = 58 + random() * 12;
      faces.push({
        points: toPoints([lift(north), lift(east), lift(south), lift(west)]),
        fill: `hsl(${198 + random() * 12}, 22%, ${topTone}%)`,
      });
      faces.push({
        points: toPoints([east, south, lift(south), lift(east)]),
        fill: `hsl(${208 + random() * 8}, 26%, ${34 + random() * 8}%)`,
      });
      faces.push({
        points: toPoints([west, south, lift(south), lift(west)]),
        fill: `hsl(${214 + random() * 8}, 28%, ${21 + random() * 7}%)`,
      });
    }
  }

  return faces;
};

/** Hand-drawn isometric city used as the hero backdrop. */
const IsometricCity: React.FC = () => {
  const faces = useMemo(buildFaces, []);

  return (
    <svg
      className="ew-city-svg"
      viewBox="0 0 1240 760"
      role="img"
      aria-label="Isometric view of the agent world"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="ew-city-glow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#7ee7ff" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#00d4ff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ew-city-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070a14" stopOpacity="0" />
          <stop offset="100%" stopColor="#070a14" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <g>
        {faces.map((face, index) => (
          <polygon key={index} points={face.points} fill={face.fill} />
        ))}
      </g>
      <rect x="0" y="0" width="1240" height="760" fill="url(#ew-city-glow)" opacity="0.55" />
      <rect x="0" y="380" width="1240" height="380" fill="url(#ew-city-shade)" />
    </svg>
  );
};

export default IsometricCity;

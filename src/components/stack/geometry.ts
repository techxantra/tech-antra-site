/**
 * THE STACK — geometry shared by the WebGL scene and the static SVG drawing.
 *
 * Six square plates (10 × 10 units, centred on the origin, lying in XZ) stacked
 * on Y. Each plate carries a drawing of its discipline:
 *   0 Workplace  → architectural floor plan
 *   1 Hardware   → racks, workstations, laptops as wire boxes
 *   2 Network    → hub-and-ring topology
 *   3 Software   → modules wired with orthogonal buses
 *   4 AI         → clustered embedding field
 *   5 Design     → an interface layout
 * Risers connect the plates: the system is one structure.
 */

import { rng } from "@/lib/utils";

export const PLATE = 5; // half size
export const GAP_REST = 1.9;
export const GAP_EXPLODED = 3.05;

export interface LayerGeometry {
  /** Flat xyz pairs: [x1,y1,z1,x2,y2,z2, …] */
  segments: number[];
  /** Flat xyz triples for point markers. */
  points: number[];
}

type Seg = number[];

const line = (s: Seg, x0: number, z0: number, x1: number, z1: number, y = 0) =>
  s.push(x0, y, z0, x1, y, z1);

const rect = (s: Seg, x0: number, z0: number, x1: number, z1: number, y = 0) => {
  line(s, x0, z0, x1, z0, y);
  line(s, x1, z0, x1, z1, y);
  line(s, x1, z1, x0, z1, y);
  line(s, x0, z1, x0, z0, y);
};

const box = (s: Seg, x0: number, z0: number, x1: number, z1: number, h: number) => {
  rect(s, x0, z0, x1, z1, 0);
  rect(s, x0, z0, x1, z1, h);
  for (const [x, z] of [
    [x0, z0],
    [x1, z0],
    [x1, z1],
    [x0, z1],
  ])
    s.push(x, 0, z, x, h, z);
};

const arc = (s: Seg, cx: number, cz: number, r: number, a0: number, a1: number, n = 24) => {
  for (let i = 0; i < n; i++) {
    const t0 = a0 + ((a1 - a0) * i) / n;
    const t1 = a0 + ((a1 - a0) * (i + 1)) / n;
    line(s, cx + Math.cos(t0) * r, cz + Math.sin(t0) * r, cx + Math.cos(t1) * r, cz + Math.sin(t1) * r);
  }
};

const cross = (s: Seg, x: number, z: number, k = 0.28) => {
  line(s, x - k, z, x + k, z);
  line(s, x, z - k, x, z + k);
};

/** Plate outline + registration marks, shared by every layer. */
function plate(s: Seg) {
  rect(s, -PLATE, -PLATE, PLATE, PLATE);
  const m = PLATE + 0.55;
  cross(s, -m, -m);
  cross(s, m, -m);
  cross(s, m, m);
  cross(s, -m, m);
}

function workplace(): LayerGeometry {
  const s: Seg = [];
  plate(s);
  // Boardroom with table
  rect(s, -5, -5, -1.4, -1.8);
  rect(s, -4.1, -4.1, -2.3, -2.7);
  // Server room + huddle rooms
  rect(s, 2.4, -5, 5, -2.8);
  rect(s, -1.4, -5, 0.9, -3.2);
  // Door swings
  arc(s, -1.4, -1.8, 0.8, -Math.PI / 2, 0, 8);
  arc(s, 2.4, -2.8, 0.7, Math.PI / 2, Math.PI, 8);
  // Reception curve
  arc(s, 3.4, 3.4, 1.3, Math.PI, 1.5 * Math.PI, 14);
  // Open office desk clusters
  for (let c = 0; c < 3; c++)
    for (let r = 0; r < 2; r++) {
      const x = -4.2 + c * 2.2;
      const z = 0.2 + r * 1.9;
      rect(s, x, z, x + 1.6, z + 0.6);
      rect(s, x, z + 0.6, x + 1.6, z + 1.2);
    }
  return { segments: s, points: [-3.2, 0, -3.4, 3.7, 0, -3.9, 3.4, 0, 3.4] };
}

function hardware(): LayerGeometry {
  const s: Seg = [];
  plate(s);
  // Server racks
  for (let i = 0; i < 3; i++) box(s, -4.3 + i * 1.15, -4.3, -3.35 + i * 1.15, -2.6, 1.15);
  // Rack unit lines on the front face
  for (let i = 0; i < 3; i++)
    for (let u = 1; u < 5; u++) {
      const x0 = -4.3 + i * 1.15;
      s.push(x0, (u * 1.15) / 5, -2.6, x0 + 0.95, (u * 1.15) / 5, -2.6);
    }
  // Workstations (towers + displays)
  box(s, 0.6, -4.2, 1.3, -2.8, 0.8);
  box(s, 2.0, -4.2, 2.7, -2.8, 0.8);
  box(s, 3.4, -4.2, 4.1, -2.8, 0.8);
  // Laptops — thin slabs in a grid
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 2; r++) box(s, -4 + c * 2.1, 0.2 + r * 2, -2.8 + c * 2.1, 1.1 + r * 2, 0.1);
  // Printer
  box(s, 1.2, -1.6, 2.9, -0.6, 0.55);
  return { segments: s, points: [] };
}

function network(): LayerGeometry {
  const s: Seg = [];
  const p: number[] = [];
  plate(s);
  const n = 10;
  const R = 3.6;
  const nodes: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.2;
    nodes.push([Math.cos(a) * R, Math.sin(a) * R]);
  }
  nodes.forEach(([x, z], i) => {
    line(s, 0, 0, x, z);
    const [nx, nz] = nodes[(i + 1) % n];
    line(s, x, z, nx, nz);
    p.push(x, 0, z);
  });
  // Edge devices fan out from alternate nodes
  nodes.forEach(([x, z], i) => {
    if (i % 2) return;
    const k = 1.28;
    line(s, x, z, x * k, z * k);
    p.push(x * k, 0, z * k);
  });
  arc(s, 0, 0, 0.55, 0, Math.PI * 2, 16);
  p.push(0, 0, 0);
  return { segments: s, points: p };
}

function software(): LayerGeometry {
  const s: Seg = [];
  plate(s);
  const mods: [number, number, number, number][] = [
    [-4.2, -4.2, -1.6, -2.8],
    [-0.9, -4.2, 1.7, -2.8],
    [2.4, -4.2, 4.2, -2.8],
    [-4.2, -1.0, -2.2, 0.6],
    [-1.3, -1.2, 1.3, 1.2],
    [2.4, -0.7, 4.2, 0.9],
    [-4.2, 2.6, -0.6, 4.2],
    [0.4, 2.8, 4.2, 4.2],
  ];
  mods.forEach(([a, b, c, d]) => rect(s, a, b, c, d));
  // Inner detail on the core module
  rect(s, -0.9, -0.8, 0.9, 0.8);
  // Orthogonal buses
  line(s, -2.9, -2.8, -2.9, -1.0);
  line(s, 0.4, -2.8, 0.4, -1.2);
  line(s, 3.3, -2.8, 3.3, -0.7);
  line(s, -2.2, -0.2, -1.3, -0.2);
  line(s, 1.3, 0.1, 2.4, 0.1);
  line(s, 0, 1.2, 0, 2.0);
  line(s, -2.4, 2.0, 2.3, 2.0);
  line(s, -2.4, 2.0, -2.4, 2.6);
  line(s, 2.3, 2.0, 2.3, 2.8);
  return { segments: s, points: [-2.9, 0, -1.9, 0.4, 0, -2.0, 3.3, 0, -1.75, 0, 0, 2.0] };
}

function intelligence(): LayerGeometry {
  const s: Seg = [];
  const p: number[] = [];
  plate(s);
  const rand = rng(7);
  const gauss = () => (rand() + rand() + rand() - 1.5) / 1.5;
  const centres: [number, number][] = [
    [-2.2, -2.0],
    [2.3, -1.6],
    [-1.6, 2.4],
    [2.0, 2.3],
  ];
  const pts: [number, number][] = [];
  centres.forEach(([cx, cz]) => {
    for (let i = 0; i < 38; i++) pts.push([cx + gauss() * 1.6, cz + gauss() * 1.6]);
  });
  for (let i = 0; i < 26; i++) pts.push([(rand() - 0.5) * 8.6, (rand() - 0.5) * 8.6]);
  const clamped = pts.map(([x, z]) => [Math.max(-4.7, Math.min(4.7, x)), Math.max(-4.7, Math.min(4.7, z))]);
  clamped.forEach(([x, z]) => p.push(x, 0, z));
  // Sparse nearest-neighbour web
  clamped.forEach(([x, z], i) => {
    if (i % 3) return;
    let best = -1;
    let bd = Infinity;
    clamped.forEach(([x2, z2], j) => {
      if (j === i) return;
      const d = (x - x2) ** 2 + (z - z2) ** 2;
      if (d < bd) {
        bd = d;
        best = j;
      }
    });
    if (best >= 0) line(s, x, z, clamped[best][0], clamped[best][1]);
  });
  // Cluster boundaries
  centres.forEach(([cx, cz]) => arc(s, cx, cz, 1.55, 0, Math.PI * 2, 28));
  return { segments: s, points: p };
}

function experience(): LayerGeometry {
  const s: Seg = [];
  plate(s);
  // Application frame
  rect(s, -4.4, -4.4, 4.4, 4.4);
  line(s, -4.4, -3.5, 4.4, -3.5); // top bar
  line(s, -2.4, -3.5, -2.4, 4.4); // sidebar
  for (let i = 0; i < 5; i++) line(s, -4.0, -2.8 + i * 0.7, -2.8, -2.8 + i * 0.7);
  // Cards
  rect(s, -1.9, -3.0, 1.1, -0.6);
  rect(s, 1.5, -3.0, 3.9, -0.6);
  rect(s, -1.9, -0.1, 3.9, 2.0);
  // Chart polyline inside the wide card
  const chart = [-1.5, 1.6, -0.6, 1.1, 0.3, 1.3, 1.2, 0.5, 2.1, 0.7, 3.0, 0.2, 3.5, 0.3];
  for (let i = 0; i < chart.length - 2; i += 2) line(s, chart[i], chart[i + 1], chart[i + 2], chart[i + 3]);
  // Button + avatar
  rect(s, 2.3, 2.7, 3.9, 3.5);
  arc(s, 3.9, -3.95, 0.25, 0, Math.PI * 2, 12);
  arc(s, -0.4, -1.8, 0.6, 0, Math.PI * 2, 20);
  return { segments: s, points: [] };
}

/** Index = stack layer (0 bottom … 5 top). */
export const layerGeometry: LayerGeometry[] = [
  workplace(),
  hardware(),
  network(),
  software(),
  intelligence(),
  experience(),
];

/** Vertical risers: [x, z, fromLayer, toLayer, isData]. Data risers carry packets. */
export const risers: [number, number, number, number, boolean][] = [
  [-PLATE, -PLATE, 0, 5, false],
  [PLATE, -PLATE, 0, 5, false],
  [PLATE, PLATE, 0, 5, false],
  [-PLATE, PLATE, 0, 5, false],
  [3.7, -3.9, 0, 1, true], // server room → racks
  [-3.8, -3.4, 1, 2, true], // racks → network
  [0, 0, 2, 3, true], // hub → core module
  [0.4, -3.5, 3, 4, true], // module → AI
  [-0.4, -1.8, 4, 5, true], // AI → interface
  [3.0, 1.5, 1, 4, true],
  [-2.4, 3.4, 2, 5, true],
];

export const layerY = (index: number, gap: number) => (index - 2.5) * gap;

/* ── Static projection for the SVG drawing ─────────────────────────────────── */

export const VIEW = { yaw: Math.PI / 4, pitch: 0.56 };

export function project(x: number, y: number, z: number, yaw = VIEW.yaw, pitch = VIEW.pitch) {
  const xr = x * Math.cos(yaw) + z * Math.sin(yaw);
  const zr = -x * Math.sin(yaw) + z * Math.cos(yaw);
  return [xr, -(y * Math.cos(pitch) - zr * Math.sin(pitch))] as const;
}

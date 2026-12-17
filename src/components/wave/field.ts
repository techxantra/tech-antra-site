/**
 * The Techxantra field — a procedural wave terrain. One height function, two
 * renderers: the WebGL particle field (GLSL copy in scene.ts) and the SVG
 * topography (server-rendered). Each sector gets its own terrain from a seed.
 */
import { rng } from "@/lib/utils";

export interface FieldParams {
  fx: number;
  fz: number;
  fxz: number;
  phase: number;
  amp: number;
}

export const HERO_FIELD: FieldParams = { fx: 0.34, fz: 0.46, fxz: 0.82, phase: 1.2, amp: 0.95 };

export function fieldFromSeed(seed: number): FieldParams {
  const r = rng(seed);
  return {
    fx: 0.22 + r() * 0.3,
    fz: 0.3 + r() * 0.4,
    fxz: 0.55 + r() * 0.6,
    phase: r() * Math.PI * 2,
    amp: 0.75 + r() * 0.5,
  };
}

export function fieldHeight(x: number, z: number, t: number, p: FieldParams) {
  return (
    p.amp *
    (0.55 * Math.sin(x * p.fx + t * 0.55) +
      0.35 * Math.sin(z * p.fz - t * 0.42 + x * 0.18) +
      0.22 * Math.sin((x + z) * p.fxz + t * 0.9 + p.phase) +
      0.12 * Math.sin(x * 1.7 - z * 1.3 + t * 1.3 + p.phase * 2))
  );
}

/** GLSL twin of fieldHeight. Keep the two in sync. */
export const FIELD_GLSL = /* glsl */ `
uniform vec4 uField;   // fx, fz, fxz, phase
uniform float uAmp;
float fieldHeight(vec2 p, float t) {
  return uAmp * (
    0.55 * sin(p.x * uField.x + t * 0.55) +
    0.35 * sin(p.y * uField.y - t * 0.42 + p.x * 0.18) +
    0.22 * sin((p.x + p.y) * uField.z + t * 0.9 + uField.w) +
    0.12 * sin(p.x * 1.7 - p.y * 1.3 + t * 1.3 + uField.w * 2.0)
  );
}`;

import { useId } from "react";
import { cn, r2 } from "@/lib/utils";
import { fieldFromSeed, fieldHeight, HERO_FIELD, type FieldParams } from "./field";

/**
 * Digital topography: the field drawn as perspective contour rows, lit from
 * electric blue to violet. Server-rendered, deterministic, zero JavaScript.
 */
export function Topography({
  seed,
  params,
  rows = 44,
  samples = 110,
  t = 2,
  className,
  dots = false,
  intensity = 1,
}: {
  seed?: number;
  params?: FieldParams;
  rows?: number;
  samples?: number;
  t?: number;
  className?: string;
  /** Render crest points instead of contour lines. */
  dots?: boolean;
  /** Multiplies line and dot opacity; above 1 for small, framed placements. */
  intensity?: number;
}) {
  const p = params ?? (seed != null ? fieldFromSeed(seed) : HERO_FIELD);
  const gid = useId().replace(/:/g, "");
  const CAM_Y = 5;
  const CAM_Z = 8;
  const HALF_W = 1.7;
  const lines: { d: string; o: number; pts: [number, number][] }[] = [];

  for (let r = 0; r < rows; r++) {
    const z = -22 + (r / (rows - 1)) * 26; // far → near
    const depth = CAM_Z - z;
    const xMax = (HALF_W * depth) / 1;
    let d = "";
    const pts: [number, number][] = [];
    for (let s = 0; s <= samples; s++) {
      const x = -xMax + (2 * xMax * s) / samples;
      const y = fieldHeight(x, z, t, p);
      const sx = x / depth;
      const sy = (CAM_Y - y) / depth;
      d += `${s ? "L" : "M"}${r2(sx * 100)} ${r2(sy * 100)}`;
      if (dots && s % 3 === 0 && y > p.amp * 0.35) pts.push([r2(sx * 100), r2(sy * 100)]);
    }
    const near = r / (rows - 1);
    lines.push({ d, o: 0.08 + near * near * 0.85, pts });
  }

  return (
    <svg
      viewBox={`${-HALF_W * 100} 10 ${HALF_W * 200} 118`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("block", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`g${gid}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--color-accent)" />
          <stop offset="0.55" stopColor="var(--color-accent)" />
          <stop offset="1" stopColor="var(--color-accent)" />
        </linearGradient>
      </defs>
      <g className="topo-rows" fill="none" stroke={`url(#g${gid})`} strokeWidth="1" vectorEffect="non-scaling-stroke">
        {lines.map((l, i) => (
          <path key={i} d={l.d} strokeOpacity={Math.min(1, (dots ? l.o * 0.35 : l.o) * intensity)} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      {dots && (
        <g fill="var(--color-accent-soft)">
          {lines.flatMap((l, i) =>
            l.pts.map(([x, y], k) => <circle key={`${i}-${k}`} cx={x} cy={y} r={0.25 + l.o * 0.45} opacity={Math.min(1, l.o * intensity)} />),
          )}
        </g>
      )}
    </svg>
  );
}

import { r2 } from "@/lib/utils";
import { layerGeometry, PLATE, project } from "./geometry";

const UNIT = 10;

/** A single plate of The Stack, drawn in axonometric — each discipline's mark. */
export function LayerGlyph({
  layer,
  className,
  pitch = 0.62,
}: {
  layer: number;
  className?: string;
  pitch?: number;
}) {
  const g = layerGeometry[layer];
  let d = "";
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < g.segments.length; i += 6) {
    const [x1, y1] = project(g.segments[i], g.segments[i + 1], g.segments[i + 2], Math.PI / 4, pitch);
    const [x2, y2] = project(g.segments[i + 3], g.segments[i + 4], g.segments[i + 5], Math.PI / 4, pitch);
    minY = Math.min(minY, y1, y2);
    maxY = Math.max(maxY, y1, y2);
    d += `M${r2(x1 * UNIT)} ${r2(y1 * UNIT)}L${r2(x2 * UNIT)} ${r2(y2 * UNIT)}`;
  }
  const w = (PLATE + 0.9) * Math.SQRT2 * UNIT;
  const pts = [];
  for (let k = 0; k < g.points.length; k += 3) {
    const [px, py] = project(g.points[k], g.points[k + 1], g.points[k + 2], Math.PI / 4, pitch);
    pts.push([r2(px * UNIT), r2(py * UNIT)]);
  }
  return (
    <svg
      viewBox={`${r2(-w)} ${r2(minY * UNIT - 4)} ${r2(w * 2)} ${r2((maxY - minY) * UNIT + 8)}`}
      className={className}
      aria-hidden="true"
    >
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      {pts.map(([x, y], i) => (
        <rect key={i} x={x - 1.4} y={y - 1.4} width="2.8" height="2.8" fill="var(--color-accent)" />
      ))}
    </svg>
  );
}

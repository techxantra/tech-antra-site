import { stackOrder } from "@/content/capabilities";
import { r2 } from "@/lib/utils";
import { GAP_REST, layerGeometry, layerY, PLATE, project, risers } from "./geometry";

const UNIT = 30;

/**
 * The Stack as a static, server-rendered axonometric drawing. It is the first
 * paint, the reduced-motion experience and the no-WebGL fallback — and it uses
 * exactly the same geometry as the live scene.
 */
export function StackDrawing({
  highlight,
  className,
  gap = GAP_REST,
}: {
  highlight?: number | null;
  className?: string;
  gap?: number;
}) {
  const toPath = (segments: number[], dy: number) => {
    let d = "";
    for (let i = 0; i < segments.length; i += 6) {
      const [x1, y1] = project(segments[i], segments[i + 1] + dy, segments[i + 2]);
      const [x2, y2] = project(segments[i + 3], segments[i + 4] + dy, segments[i + 5]);
      d += `M${r2(x1 * UNIT)} ${r2(y1 * UNIT)}L${r2(x2 * UNIT)} ${r2(y2 * UNIT)}`;
    }
    return d;
  };

  const ext = (PLATE + 1.2) * Math.SQRT2 * UNIT;
  const top = -(layerY(5, gap) + 1.2) * UNIT * Math.cos(0.56) - ext * Math.sin(0.56);
  const h = -top * 2;

  return (
    <svg
      viewBox={`${r2(-ext)} ${r2(top)} ${r2(ext * 2)} ${r2(h)}`}
      className={className}
      role="img"
      aria-label="The Stack: six connected layers (workplace, hardware, network, software, AI and design) drawn as one structure."
    >
      {risers.map(([x, z, a, b, data], i) => {
        const [x1, y1] = project(x, layerY(a, gap), z);
        const [x2, y2] = project(x, layerY(b, gap), z);
        return (
          <line
            key={i}
            x1={r2(x1 * UNIT)}
            y1={r2(y1 * UNIT)}
            x2={r2(x2 * UNIT)}
            y2={r2(y2 * UNIT)}
            stroke={data ? "var(--color-accent)" : "currentColor"}
            strokeOpacity={data ? 0.85 : 0.2}
            strokeDasharray={data ? "2 5" : undefined}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
      {layerGeometry.map((g, i) => {
        const cap = stackOrder[i];
        const active = highlight === i;
        const dim = highlight != null && !active;
        const dy = layerY(i, gap);
        return (
          <g
            key={cap.id}
            data-layer={i}
            style={{
              color: active ? "var(--color-accent)" : "currentColor",
              opacity: dim ? 0.22 : 1,
              transition: "opacity .4s, color .4s",
            }}
          >
            <path
              d={toPath(g.segments, dy)}
              fill="none"
              stroke="currentColor"
              strokeOpacity={active ? 1 : 0.62}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            {Array.from({ length: g.points.length / 3 }, (_, k) => {
              const [px, py] = project(g.points[k * 3], g.points[k * 3 + 1] + dy, g.points[k * 3 + 2]);
              return (
                <rect
                  key={k}
                  x={r2(px * UNIT - 1.5)}
                  y={r2(py * UNIT - 1.5)}
                  width="3"
                  height="3"
                  fill={i === 4 ? "currentColor" : "var(--color-accent)"}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

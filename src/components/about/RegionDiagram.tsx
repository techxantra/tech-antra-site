import { site } from "@/content/site";

/**
 * Reach, drawn as a radar: Guwahati at the centre, the Northeast as the near
 * field, India as the delivery range. Deliberately abstract — not a map.
 */
export function RegionDiagram() {
  const rings = [
    { r: 60, label: site.location.city, sub: "Headquarters" },
    { r: 140, label: "Northeast India", sub: "On-site, close by" },
    { r: 230, label: "India", sub: "Delivery nationwide" },
  ];
  return (
    <svg viewBox="-260 -260 520 520" className="w-full" role="img" aria-label="Headquartered in Guwahati, working across Northeast India, delivering across India.">
      <defs>
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-accent)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor">
        {rings.map((ring, i) => (
          <circle key={ring.r} r={ring.r} strokeOpacity={0.5 - i * 0.12} strokeDasharray={i === 2 ? "3 6" : undefined} />
        ))}
        <path d="M-250 0H250M0 -250V250" strokeOpacity="0.15" />
        {Array.from({ length: 72 }, (_, i) => {
          const a = (i / 72) * Math.PI * 2;
          const r1 = 236;
          const r2 = i % 6 === 0 ? 248 : 242;
          return (
            <path
              key={i}
              d={`M${(Math.cos(a) * r1).toFixed(1)} ${(Math.sin(a) * r1).toFixed(1)}L${(Math.cos(a) * r2).toFixed(1)} ${(Math.sin(a) * r2).toFixed(1)}`}
              strokeOpacity="0.4"
            />
          );
        })}
      </g>
      {/* Radar sweep */}
      <g style={{ animation: "spin 9s linear infinite", transformOrigin: "0 0" }}>
        <path d="M0 0L230 0A230 230 0 0 0 199.2 -115Z" fill="url(#sweep)" />
      </g>
      <circle r="6" fill="var(--color-accent)" />
      <circle r="12" fill="none" stroke="var(--color-accent)" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pulse-ring 2.6s ease-out infinite" }} />
      {rings.map((ring, i) => (
        <g key={ring.label} transform={`translate(${(ring.r * 0.72).toFixed(1)} ${(-ring.r * 0.69).toFixed(1)})`}>
          <rect x="-3" y="-3" width="6" height="6" fill={i === 0 ? "var(--color-accent)" : "currentColor"} />
          <text x="10" y="-2" className="fill-current font-sans text-[15px]">
            {ring.label}
          </text>
          <text x="10" y="13" className="fill-current font-mono text-[9px] uppercase" opacity="0.6">
            {ring.sub}
          </text>
        </g>
      ))}
      <text x="-250" y="-238" className="fill-current font-mono text-[9px]" opacity="0.6">
        {site.location.lat.toFixed(4)}° N {site.location.lng.toFixed(4)}° E
      </text>
      <style>{`@keyframes spin { to { transform: rotate(-360deg) } }`}</style>
    </svg>
  );
}

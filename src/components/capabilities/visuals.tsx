"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { CapabilityId } from "@/content/capabilities";
import { rng } from "@/lib/utils";

/* Shared drawing vocabulary ─────────────────────────────────────────────── */

const T = "font-mono text-[9px] uppercase";

/** A data packet travelling along an SVG path (CSS offset-path). */
function Packet({ d, dur = 3, delay = 0 }: { d: string; dur?: number; delay?: number }) {
  return (
    <rect
      x="-2.5"
      y="-2.5"
      width="5"
      height="5"
      fill="var(--color-accent)"
      style={{
        offsetPath: `path('${d}')`,
        offsetRotate: "0deg",
        animation: `travel ${dur}s linear ${delay}s infinite`,
      }}
    />
  );
}

function Box({ x, y, w, h, label, hot }: { x: number; y: number; w: number; h: number; label: string; hot?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={hot ? "var(--color-accent)" : "currentColor"} />
      <text x={x + 6} y={y + 13} className={T} fill="currentColor">
        {label}
      </text>
    </g>
  );
}

/* 01 — Software: a service architecture ─────────────────────────────────── */

function SoftwareVisual() {
  const links = [
    "M60 62V112",
    "M190 62V112",
    "M320 62V112",
    "M60 148V190",
    "M190 148V190",
    "M320 148V190",
    "M60 230V262H160",
    "M320 230V262H220",
    "M190 230V246",
  ];
  return (
    <svg viewBox="0 0 400 300" className="size-full">
      <g strokeWidth="1" vectorEffect="non-scaling-stroke">
        <Box x={10} y={22} w={100} h={40} label="Web app" />
        <Box x={140} y={22} w={100} h={40} label="Mobile app" />
        <Box x={270} y={22} w={110} h={40} label="Partner API" />
        <rect x="10" y="112" width="370" height="36" fill="none" stroke="var(--color-accent)" />
        <text x="16" y="134" className={T} fill="var(--color-accent)">
          API gateway · auth · rate limits · audit log
        </text>
        <Box x={10} y={190} w={100} h={40} label="Identity" />
        <Box x={140} y={190} w={100} h={40} label="Workflow" hot />
        <Box x={270} y={190} w={110} h={40} label="Billing" />
        {/* database cylinder */}
        <g fill="none" stroke="currentColor">
          <ellipse cx="190" cy="252" rx="30" ry="6" />
          <path d="M160 252v28M220 252v28" />
          <path d="M160 280a30 6 0 0 0 60 0" />
        </g>
        <text x="232" y="276" className={T} fill="currentColor">
          Postgres
        </text>
        {links.map((d) => (
          <path key={d} d={d} fill="none" stroke="currentColor" strokeOpacity="0.55" strokeDasharray="3 3" />
        ))}
      </g>
      {links.map((d, i) => (
        <Packet key={d} d={d} dur={1.8 + (i % 3) * 0.5} delay={i * 0.35} />
      ))}
    </svg>
  );
}

/* 02 — AI: an embedding field that organises itself ─────────────────────── */

function AIVisual() {
  const ref = useRef<SVGSVGElement>(null);
  const [clustered, setClustered] = useState(false);
  const centres = useMemo(
    () => [
      { x: 110, y: 95, label: "Invoices" },
      { x: 290, y: 90, label: "Contracts" },
      { x: 115, y: 215, label: "Queries" },
      { x: 285, y: 215, label: "Reports" },
    ],
    [],
  );
  const dots = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: 96 }, (_, i) => {
      const c = centres[i % 4];
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * 34;
      return {
        sx: 20 + r() * 360,
        sy: 20 + r() * 260,
        cx: c.x + Math.cos(a) * d,
        cy: c.y + Math.sin(a) * d,
        k: i % 4,
      };
    });
  }, [centres]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) {
        setClustered(true);
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          timer = setInterval(() => setClustered((v) => !v), 4200);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 400 300" className="size-full">
      {centres.map((c, i) => (
        <g key={c.label} style={{ opacity: clustered ? 1 : 0, transition: `opacity .8s ${0.6 + i * 0.12}s` }}>
          <circle cx={c.x} cy={c.y} r="48" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="2 4" />
          <text x={c.x - 46} y={c.y - 54} className={T} fill={i === 0 ? "var(--color-accent)" : "currentColor"}>
            {c.label}
          </text>
        </g>
      ))}
      {dots.map((d, i) => (
        <circle
          key={i}
          r={d.k === 0 ? 2.6 : 2}
          cx={0}
          cy={0}
          fill={d.k === 0 ? "var(--color-accent)" : "currentColor"}
          style={{
            transform: `translate(${clustered ? d.cx : d.sx}px, ${clustered ? d.cy : d.sy}px)`,
            transition: `transform 1.6s cubic-bezier(0.16,1,0.3,1) ${(i % 12) * 0.03}s`,
          }}
        />
      ))}
      <text x="12" y="290" className={T} fill="currentColor" opacity="0.7">
        {clustered ? "State: organised · 4 clusters" : "State: unstructured input"}
      </text>
    </svg>
  );
}

/* 03 — Design: type, colour, grid and a redlined component ─────────────── */

function DesignVisual() {
  return (
    <div className="absolute inset-0 grid grid-cols-[1.1fr_1fr]">
      {/* 12-col overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-12 gap-2 px-3 opacity-[0.07]">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="bg-current" />
        ))}
      </div>
      <div className="relative flex flex-col justify-between border-r border-current/20 p-4">
        <span className={T}>Anton · Space Grotesk · Plex Mono</span>
        <span
          className="vf block text-[clamp(4rem,9vw,8rem)] leading-none"
          style={{ ["--wght" as string]: 760, animation: "wdth-sweep 4s ease-in-out infinite alternate" } as CSSProperties}
        >
          Aa
        </span>
        <span className={T}>Display · Body · Mono</span>
      </div>
      <div className="relative flex flex-col">
        {[
          ["Canvas", "#F5F5F2", "bg-canvas text-fg"],
          ["Ink", "#111214", "bg-fg text-canvas"],
          ["Signal Blue", "#2B5CFF", "bg-accent-fill text-white"],
        ].map(([n, hex, cls]) => (
          <span key={n} className={`flex flex-1 items-end justify-between border-b border-current/20 p-2 ${cls}`}>
            <span className={T}>{n}</span>
            <span className={T}>{hex}</span>
          </span>
        ))}
        <div className="relative flex flex-[1.3] items-center justify-center p-3">
          {/* Redlined button */}
          <span className="relative">
            <span className="label block border border-current px-4 py-3">Submit</span>
            <span className="absolute -top-4 right-0 left-0 flex items-center text-accent-soft">
              <span className="h-px flex-1 bg-current" />
              <span className="px-1 font-mono text-[8px]">128</span>
              <span className="h-px flex-1 bg-current" />
            </span>
            <span className="absolute top-0 -right-6 bottom-0 flex flex-col items-center text-accent-soft">
              <span className="w-px flex-1 bg-current" />
              <span className="font-mono text-[8px]">44</span>
              <span className="w-px flex-1 bg-current" />
            </span>
          </span>
        </div>
      </div>
      <style>{`@keyframes wdth-sweep { from { --wdth: 62 } to { --wdth: 125 } }`}</style>
    </div>
  );
}

/* 04 — Hardware: rack elevation with live status ────────────────────────── */

/** Rack elevation; kept for pages that need a hardware-only drawing. */
export function HardwareVisual() {
  const units: [number, string][] = [
    [1, "Firewall"],
    [1, "Core switch"],
    [1, "Patch panel"],
    [2, "Application server"],
    [2, "Database server"],
    [2, "NAS · backup"],
    [1, "KVM console"],
    [2, "UPS"],
  ];
  const U = 20;
  let y = 30;
  return (
    <svg viewBox="0 0 400 300" className="size-full">
      <g fill="none" stroke="currentColor">
        {/* rack frame */}
        <rect x="110" y="22" width="170" height={12 * U + 16} />
        <path d="M118 22v256M272 22v256" strokeOpacity="0.4" />
        {/* dimension: height */}
        <path d="M80 30v240M76 30h8M76 270h8" stroke="var(--color-accent)" />
        {/* dimension: width */}
        <path d="M110 12h170M110 8v8M280 8v8" stroke="var(--color-accent)" />
      </g>
      <text x="62" y="154" className={T} fill="var(--color-accent)" transform="rotate(-90 62 154)">
        12U
      </text>
      <text x="184" y="9" className={T} fill="var(--color-accent)">
        19&quot;
      </text>
      {units.map(([h, label], i) => {
        const top = y;
        y += h * U;
        const slide = i === 3;
        return (
          <g key={label} style={slide ? { animation: "rack-slide 5s var(--ease-mech) infinite" } : undefined}>
            <rect x="122" y={top + 1} width="146" height={h * U - 2} fill="var(--sheet-bg, transparent)" stroke="currentColor" />
            {Array.from({ length: h === 2 ? 6 : 4 }, (_, k) => (
              <path key={k} d={`M${176 + k * 10} ${top + 5}v${h * U - 10}`} stroke="currentColor" strokeOpacity="0.3" />
            ))}
            <circle
              cx="132"
              cy={top + h * U * 0.5}
              r="2.2"
              fill={i % 3 === 0 ? "var(--color-accent)" : "currentColor"}
              style={{ animation: `blink ${1.2 + (i % 4) * 0.4}s steps(1) ${i * 0.2}s infinite` }}
            />
            <path d={`M282 ${top + (h * U) / 2}h26`} stroke="currentColor" strokeOpacity="0.5" />
            <text x="312" y={top + (h * U) / 2 + 3} className={T} fill="currentColor">
              {label}
            </text>
          </g>
        );
      })}
      <style>{`@keyframes rack-slide { 0%,35%,100% { transform: translateX(0) } 50%,85% { transform: translateX(-46px) } }`}</style>
    </svg>
  );
}

/* 05 — Network: topology with live traffic ─────────────────────────────── */

function NetworkVisual() {
  const access = [80, 200, 320];
  const ends = [40, 80, 120, 160, 200, 240, 280, 320, 360];
  const links: string[] = [
    "M200 46V84",
    "M200 104V138",
    ...access.map((x) => `M200 158V176H${x}V196`),
    ...ends.map((x, i) => `M${access[Math.floor(i / 3)]} 216V236H${x}V254`),
  ];
  return (
    <svg viewBox="0 0 400 300" className="size-full">
      <g fill="none" stroke="currentColor">
        {links.map((d) => (
          <path key={d} d={d} strokeOpacity="0.55" />
        ))}
        {/* ISP / internet */}
        <path d="M168 46a16 16 0 0 1 8-26a20 20 0 0 1 36-4a16 16 0 0 1 22 30z" />
        <rect x="160" y="84" width="80" height="20" stroke="var(--color-accent)" />
        <rect x="150" y="138" width="100" height="20" />
        {access.map((x) => (
          <rect key={x} x={x - 30} y="196" width="60" height="20" />
        ))}
      </g>
      <text x="190" y="36" className={T} fill="currentColor">
        ISP
      </text>
      <text x="168" y="97" className={T} fill="var(--color-accent)">
        Firewall
      </text>
      <text x="158" y="151" className={T} fill="currentColor">
        Core switch
      </text>
      {access.map((x, i) => (
        <text key={x} x={x - 24} y="209" className={T} fill="currentColor">
          Access {i + 1}
        </text>
      ))}
      {ends.map((x, i) => (
        <g key={x}>
          {i % 3 === 1 ? (
            <>
              <circle cx={x} cy="262" r="5" fill="var(--color-accent)" />
              <circle
                cx={x}
                cy="262"
                r="7"
                fill="none"
                stroke="var(--color-accent)"
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  animation: `pulse-ring 2.4s ease-out ${i * 0.3}s infinite`,
                }}
              />
            </>
          ) : (
            <rect x={x - 6} y="256" width="12" height="10" fill="none" stroke="currentColor" />
          )}
        </g>
      ))}
      <text x="12" y="290" className={T} fill="currentColor" opacity="0.7">
        ● Access point ▢ Endpoint
      </text>
      {links.map((d, i) => (
        <Packet key={d} d={d} dur={1.4 + (i % 4) * 0.35} delay={i * 0.27} />
      ))}
    </svg>
  );
}

/* 06 — Workplace: floor plan with devices placed ───────────────────────── */

function WorkplaceVisual() {
  const devices: [number, number, string][] = [
    [70, 70, "VC"],
    [210, 50, "AP"],
    [330, 60, "SR"],
    [120, 190, "AP"],
    [250, 200, "PR"],
    [330, 230, "AP"],
    [60, 250, "DS"],
  ];
  return (
    <svg viewBox="0 0 400 300" className="size-full">
      <g fill="none" stroke="currentColor">
        {/* external walls */}
        <path d="M14 14H386V286H14Z" strokeWidth="4" />
        {/* boardroom */}
        <path d="M14 120H150V60M150 30V14" strokeWidth="2.5" />
        <path d="M150 60a30 30 0 0 0-30-30" strokeOpacity="0.6" />
        <rect x="40" y="52" width="80" height="40" strokeOpacity="0.6" />
        {/* server room + huddle */}
        <path d="M280 14V110H386M300 110V96" strokeWidth="2.5" />
        <path d="M190 14V100H250" strokeWidth="2.5" />
        {/* open office desks */}
        {[0, 1, 2].map((c) =>
          [0, 1].map((r) => (
            <g key={`${c}${r}`} strokeOpacity="0.6">
              <rect x={170 + c * 60} y={150 + r * 56} width="46" height="18" />
              <rect x={170 + c * 60} y={168 + r * 56} width="46" height="18" />
            </g>
          )),
        )}
        {/* reception */}
        <path d="M24 286a70 70 0 0 1 70-70" strokeWidth="2.5" />
      </g>
      {[
        [26, 140, "Boardroom"],
        [292, 128, "Server rm"],
        [196, 116, "Huddle"],
        [170, 274, "Open office · 24 seats"],
        [26, 210, "Reception"],
      ].map(([x, y, t]) => (
        <text key={t as string} x={x as number} y={y as number} className={T} fill="currentColor" opacity="0.75">
          {t}
        </text>
      ))}
      {devices.map(([x, y, code], i) => (
        <g
          key={i}
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
            animation: `device-in 6s var(--ease-expo) ${i * 0.35}s infinite`,
          }}
        >
          <circle cx={x} cy={y} r="10" fill="var(--color-accent)" />
          <text x={x} y={y + 3} textAnchor="middle" className="font-mono text-[8px]" fill="var(--color-fg)">
            {code}
          </text>
        </g>
      ))}
      <style>{`@keyframes device-in { 0% { transform: scale(0); opacity: 0 } 8%, 88% { transform: scale(1); opacity: 1 } 100% { transform: scale(1); opacity: 0 } }`}</style>
    </svg>
  );
}

/* 03 — Marketing: channel funnel feeding a rising, tracked curve ───────── */

function MarketingVisual() {
  const stages = [
    { label: "Reach", w: 300 },
    { label: "Engage", w: 230 },
    { label: "Enquire", w: 160 },
    { label: "Convert", w: 96 },
  ];
  const curve = "M40 262 C 110 250, 150 236, 196 214 S 290 150, 360 84";
  return (
    <svg viewBox="0 0 400 300" className="size-full">
      {/* funnel */}
      {stages.map((st, i) => (
        <g key={st.label}>
          <rect
            x={200 - st.w / 2}
            y={22 + i * 24}
            width={st.w}
            height="16"
            fill={i === 3 ? "var(--color-accent)" : "none"}
            stroke={i === 3 ? "var(--color-accent)" : "currentColor"}
            strokeOpacity={i === 3 ? 1 : 0.55}
          />
          <text x={200 - st.w / 2 - 6} y={34 + i * 24} textAnchor="end" className={T} fill="currentColor" opacity="0.7">
            {st.label}
          </text>
        </g>
      ))}
      <text x="352" y="34" className={T} fill="currentColor" opacity="0.6" textAnchor="end">
        SEO · Social · Ads · Content
      </text>
      {/* axes */}
      <g stroke="currentColor" strokeOpacity="0.35">
        <path d="M40 130V270H370" fill="none" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <path key={k} d={`M${40 + k * 64} 270v4`} />
        ))}
      </g>
      {[150, 190, 230].map((y) => (
        <path key={y} d={`M40 ${y}H370`} stroke="currentColor" strokeOpacity="0.08" />
      ))}
      <path d={curve} fill="none" stroke="var(--color-accent)" strokeWidth="1.6" />
      <path d={curve} fill="none" stroke="var(--color-accent)" strokeWidth="1.6" strokeDasharray="4 10" style={{ animation: "dash-flow 2.4s linear infinite" }} />
      <Packet d={curve} dur={4} />
      <circle cx="360" cy="84" r="4" fill="var(--color-accent)" />
      <text x="300" y="76" className={T} fill="var(--color-accent)">
        Enquiries ↑
      </text>
      {["M1", "M2", "M3", "M4", "M5", "M6"].map((m, k) => (
        <text key={m} x={36 + k * 64} y="290" className={T} fill="currentColor" opacity="0.5">
          {m}
        </text>
      ))}
    </svg>
  );
}

/* 04 — WhatsApp: a conversation, automated end to end ─────────────────── */

function WhatsAppVisual() {
  const msgs = [
    { me: false, y: 34, w: 170, text: "Hi! Room free on Friday?" },
    { me: true, y: 72, w: 186, text: "Yes, 2 rooms. Book one?" },
    { me: false, y: 110, w: 90, text: "Deluxe, please" },
    { me: true, y: 148, w: 196, text: "Confirmed · Ref TX-2041" },
  ];
  const flow = ["Customer", "Bot", "CRM", "Team"];
  return (
    <svg viewBox="0 0 400 300" className="size-full">
      {/* phone frame */}
      <rect x="20" y="14" width="236" height="272" fill="none" stroke="currentColor" strokeOpacity="0.45" />
      <path d="M20 26H256" stroke="currentColor" strokeOpacity="0.2" />
      <text x="30" y="23" className={T} fill="currentColor" opacity="0.6">
        Business · verified
      </text>
      {msgs.map((m, i) => {
        const x = m.me ? 246 - m.w : 30;
        return (
          <g key={m.text} style={{ animation: `msg-in 8s var(--ease-expo) ${i * 0.9}s infinite both` }}>
            <rect
              x={x}
              y={m.y}
              width={m.w}
              height="24"
              fill={m.me ? "var(--color-accent-fill)" : "none"}
              stroke={m.me ? "none" : "currentColor"}
              strokeOpacity="0.55"
            />
            <text x={x + 8} y={m.y + 15} className={T} fill={m.me ? "var(--color-fg)" : "currentColor"}>
              {m.text}
            </text>
          </g>
        );
      })}
      {/* quick replies */}
      <g style={{ animation: "msg-in 8s var(--ease-expo) 4.2s infinite both" }}>
        {["Directions", "Pay now", "Call us"].map((q, i) => (
          <g key={q}>
            <rect x={30 + i * 74} y="190" width="68" height="20" fill="none" stroke="var(--color-accent)" />
            <text x={36 + i * 74} y="203" className={T} fill="var(--color-accent)">
              {q}
            </text>
          </g>
        ))}
      </g>
      <path d="M30 262H246" stroke="currentColor" strokeOpacity="0.3" />
      <text x="30" y="276" className={T} fill="currentColor" opacity="0.5">
        Type a message
      </text>
      {/* integration flow */}
      {flow.map((f, i) => (
        <g key={f}>
          <rect x="296" y={40 + i * 64} width="84" height="26" fill="none" stroke={i === 1 ? "var(--color-accent)" : "currentColor"} strokeOpacity={i === 1 ? 1 : 0.55} />
          <text x="304" y={57 + i * 64} className={T} fill={i === 1 ? "var(--color-accent)" : "currentColor"}>
            {f}
          </text>
        </g>
      ))}
      <path d="M338 66V104M338 130V168M338 194V232" stroke="currentColor" strokeOpacity="0.45" />
      <Packet d="M338 66V232" dur={3.2} />
      <style>{`@keyframes msg-in { 0% { opacity: 0; transform: translateY(6px) } 6%, 90% { opacity: 1; transform: none } 100% { opacity: 0 } }`}</style>
    </svg>
  );
}

const visuals: Record<CapabilityId, () => React.JSX.Element> = {
  software: SoftwareVisual,
  ai: AIVisual,
  marketing: MarketingVisual,
  whatsapp: WhatsAppVisual,
  design: DesignVisual,
  hardware: NetworkVisual,
  workplace: WorkplaceVisual,
};

/** The animated technical drawing for one capability. */
export function CapabilityVisual({ id }: { id: CapabilityId }) {
  const Visual = visuals[id];
  return <Visual />;
}

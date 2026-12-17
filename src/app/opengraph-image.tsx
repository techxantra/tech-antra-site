import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} · ${site.positioning}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social card in the site's editorial style: light canvas, the mark, one line of type. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f5f2",
          color: "#111214",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <path d="M5 8L11.5 16L5 24" fill="none" stroke="#111214" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M27 8L20.5 16L27 24" fill="none" stroke="#111214" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="16" cy="16" r="2.6" fill="#2b5cff" />
          </svg>
          <span style={{ fontSize: 44, fontWeight: 600, letterSpacing: -1.5 }}>{site.name}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1, letterSpacing: -4 }}>
          <span>We engineer</span>
          <span>
            what&rsquo;s next<span style={{ color: "#2b5cff" }}>.</span>
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(17,18,20,0.15)",
            paddingTop: 24,
            fontSize: 24,
            color: "#4d5158",
          }}
        >
          <span>{site.positioning}</span>
          <span>
            {site.location.city}, {site.location.state} · Delivering across India
          </span>
        </div>
      </div>
    ),
    size,
  );
}

/** The bracket mark on the dark tile, for app and home-screen icons. Full-bleed so platforms can mask it. */
export function AppIcon({ size }: { size: number }) {
  return (
    <div style={{ width: size, height: size, display: "flex", background: "#111214" }}>
      <svg width={size} height={size} viewBox="0 0 32 32">
        <path d="M8.5 11L12.6 16L8.5 21" fill="none" stroke="#f5f5f2" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23.5 11L19.4 16L23.5 21" fill="none" stroke="#f5f5f2" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="16" r="2.1" fill="#5b85ff" />
      </svg>
    </div>
  );
}

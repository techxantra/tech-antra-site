import { cn } from "@/lib/utils";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE TECHXANTRA IDENTITY
 *
 *  The x of the name is drawn as two code brackets turned to face each other —
 *  › ‹ — meeting at a single blue point. Read together they form the X; the
 *  point is the bindu at the centre of a yantra, the one place where every
 *  layer of a system comes together.
 *
 *  · <Logotype />  the name with the bracket-x set inside it (primary logo)
 *  · <BrandMark /> the x on its own, for icons and small spaces
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* Geometry of the x, in hundredths of an em, matched to Inter Tight Medium. */
const H = 54.6; // x-height
const T = 8.8; // stroke thickness
const W = 66; // glyph width
const CX = W / 2;
const E = 1.5; // side bearing at the open ends
const round = (n: number) => Math.round(n * 100) / 100;

/**
 * Bracket outlines for a given point size. The point always keeps the same
 * clearance from the bracket tips, so a larger point pushes them apart.
 * Small sizes use a larger point so it never disappears.
 */
function geometry(dot: number) {
  const tip = CX - dot - 3.2;
  let arm = T; // horizontal arm width that gives a true stroke thickness of T
  for (let i = 0; i < 40; i++) arm = (T * Math.hypot(tip - E - arm, H / 2)) / (H / 2);
  const pts: [number, number][] = [
    [E, 0],
    [E + arm, 0],
    [tip, H / 2],
    [E + arm, H],
    [E, H],
    [tip - arm, H / 2],
  ];
  return {
    dot,
    left: pts.map(([x, y]) => `${round(x)},${round(y)}`).join(" "),
    right: pts.map(([x, y]) => `${round(W - x)},${round(y)}`).join(" "),
  };
}
const LARGE = geometry(6.4);
const SMALL = geometry(8.2);

/**
 * The bracket-x, sized and aligned to sit inside running text like a letter.
 * A real, transparent "x" sits on top, so the word still reads, copies and is
 * announced as "Techxantra" (WCAG 2.5.3 label in name).
 */
export function XGlyph({ className, small = false }: { className?: string; small?: boolean }) {
  const g = small ? SMALL : LARGE;
  return (
    <span className="relative inline-block">
      <span className="absolute inset-0 text-center text-transparent select-text">x</span>
      <svg
      viewBox={`0 0 ${W} ${H}`}
      className={cn("inline-block align-baseline", className)}
      style={{ width: `${W / 100}em`, height: `${H / 100}em`, margin: "0 0.035em", overflow: "visible" }}
      aria-hidden="true"
    >
      <g className="lx-l">
        <polygon points={g.left} fill="currentColor" />
      </g>
      <g className="lx-r">
        <polygon points={g.right} fill="currentColor" />
      </g>
      <circle className="lx-ring" cx={CX} cy={H / 2} r={g.dot} fill="none" stroke="var(--color-accent)" strokeWidth="1.2" />
      <circle className="lx-dot" cx={CX} cy={H / 2} r={g.dot} fill="var(--color-accent)" />
      </svg>
    </span>
  );
}

/** The primary logo: the name, with the bracket-x set as its own letter. */
export function Logotype({
  className,
  lock,
  small = false,
}: {
  className?: string;
  lock?: "open" | "locked";
  /** For sizes under about 28px: a larger point. */
  small?: boolean;
}) {
  return (
    <span
      className={cn("inline-flex items-baseline leading-none font-medium tracking-[-0.035em]", className)}
      data-lock={lock}
    >
      <span>Tech</span>
      <XGlyph small={small} />
      <span>antra</span>
    </span>
  );
}

/**
 * The x on its own. `small` is drawn heavier with a larger point, for anything
 * under about 20px, so the blue point never disappears.
 */
export function BrandMark({ className, small = false }: { className?: string; small?: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("shrink-0", className)}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={small ? 3.8 : 2.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {small ? (
        <>
          <path d="M5 8.5L11 16L5 23.5" />
          <path d="M27 8.5L21 16L27 23.5" />
          <circle cx="16" cy="16" r="3.4" fill="var(--color-accent)" stroke="none" />
        </>
      ) : (
        <>
          <path d="M5 8L11.5 16L5 24" />
          <path d="M27 8L20.5 16L27 24" />
          <circle cx="16" cy="16" r="2.6" fill="var(--color-accent)" stroke="none" />
        </>
      )}
    </svg>
  );
}

/** Header logo. */
export function Wordmark({ className }: { className?: string }) {
  return <Logotype small className={cn("text-[1.3em]", className)} />;
}

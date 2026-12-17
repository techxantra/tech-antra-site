"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Scales a single line of display type to exactly fill its container's width —
 * the typographic equivalent of a full-bleed image.
 */
export function FitText({
  children,
  className,
  style,
  as: Tag = "p",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: "p" | "span" | "h1" | "h2" | "div";
}) {
  const outer = useRef<HTMLElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const fit = () => {
      i.style.fontSize = "100px";
      const ratio = o.clientWidth / i.scrollWidth;
      i.style.fontSize = `${Math.floor(100 * ratio * 0.995)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  return (
    <Tag ref={outer as never} className={className} style={style}>
      <span ref={inner} className="inline-block whitespace-nowrap" style={{ fontSize: "16vw" }}>
        {children}
      </span>
    </Tag>
  );
}

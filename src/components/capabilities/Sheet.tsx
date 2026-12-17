"use client";

import { useRef, type ReactNode } from "react";
import { usePlayWhenVisible } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/**
 * A quiet frame for each illustration: thin border, one plain caption.
 * Animations inside pause automatically while the frame is off screen.
 */
export function Sheet({
  fig,
  title,
  children,
  className,
}: {
  fig: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  usePlayWhenVisible(ref);
  return (
    <figure ref={ref} className={cn("group/sheet relative", className)}>
      <div className="relative aspect-[4/3] overflow-hidden border border-rule">{children}</div>
      <figcaption className="label mt-3 flex gap-3 text-subtle">
        <span>{fig}</span>
        <span className="truncate">{title}</span>
      </figcaption>
    </figure>
  );
}

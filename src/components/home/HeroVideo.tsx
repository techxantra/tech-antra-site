"use client";

import { useEffect, useRef } from "react";
import { useMotionPaused } from "@/lib/motion";

/**
 * Full-bleed looping background film for the hero. Muted and decorative.
 * Holds on the poster frame when motion is paused (by the visitor or the
 * system), skips the download for data-saver visitors, and pauses whenever
 * the hero is off screen.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(true);
  const paused = useMotionPaused();

  // Attach the source lazily, once, for visitors who will actually see it move.
  useEffect(() => {
    const v = ref.current;
    if (!v || paused || v.getAttribute("src")) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;
    v.src = src;
  }, [src, paused]);

  // Play only while on screen and while motion is allowed.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const sync = () => {
      if (!v.getAttribute("src")) return;
      if (visible.current && !paused) void v.play().catch(() => {});
      else v.pause();
    };
    sync();
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      sync();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [paused]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#06244f]">
      <video ref={ref} data-hero-film poster={poster} muted loop playsInline preload="none" className="size-full object-cover" />
      {/* Deepens the blue so type stays readable; heaviest under the standfirst. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(3_12_30/0.35),rgb(3_12_30/0.15)_40%,rgb(3_12_30/0.55))]" />
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { FitText } from "@/components/ui/FitText";
import { Logotype } from "@/components/ui/Wordmark";
import { useMotionPaused } from "@/lib/motion";

/**
 * The footer signature: the logotype set edge to edge. When it scrolls into
 * view the blue point appears first, then the two brackets slide in from
 * either side and lock onto it. Without motion it is simply shown locked.
 */
export function FooterLogo() {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useMotionPaused();
  const [lock, setLock] = useState<"open" | "locked">("locked");

  useEffect(() => {
    const el = ref.current;
    if (!el || paused) return;
    // Below the fold on load, so opening it here is never seen.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setLock("open");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLock("locked");
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [paused]);

  return (
    <div ref={ref} className="gutter overflow-hidden pt-12 pb-2" aria-hidden="true">
      <FitText className="leading-[0.86]">
        <span className="footer-sweep">
          <Logotype lock={lock} className="tracking-[-0.055em]" />
        </span>
      </FitText>
    </div>
  );
}

"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Wipes its content in through a rising mask as it enters the viewport, and
 * drifts the content inside the mask on scroll (parallax). Static under reduced motion.
 */
export function MaskReveal({
  children,
  className,
  parallax = 6,
}: {
  children: ReactNode;
  className?: string;
  /** Inner drift range in percent of its height. 0 disables. */
  parallax?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const inner = el.firstElementChild as HTMLElement;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set(el, { clipPath: "inset(100% 0% 0% 0%)" });
        el.dataset.mask = "live"; // hand over from the CSS pre-hide to GSAP
        gsap.to(el, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          ease: "expo.inOut",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
        gsap.from(inner, { scale: 1.18, duration: 2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        if (parallax) {
          gsap.fromTo(
            inner.firstElementChild,
            { yPercent: -parallax },
            {
              yPercent: parallax,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-mask="pending" className={cn("overflow-hidden", className)}>
      <div className="size-full">
        <div className="size-full">{children}</div>
      </div>
    </div>
  );
}

"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** lines: masked line rise (headlines) · fade: soft rise (blocks) · words: word cascade */
  mode?: "lines" | "fade" | "words";
  delay?: number;
  /** Reveal immediately on mount instead of when scrolled into view. */
  immediate?: boolean;
  id?: string;
};

/**
 * The house reveal. Headlines rise out of a mask line by line — like sheets
 * pulled from a plan chest. Blocks simply settle into place.
 */
export function Reveal({
  as: Tag = "div",
  children,
  className,
  mode = "lines",
  delay = 0,
  immediate = false,
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const trigger = immediate ? undefined : { trigger: el, start: "top 88%", once: true };
        if (mode === "fade") {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 1.1, delay, scrollTrigger: trigger },
          );
          return;
        }
        gsap.set(el, { autoAlpha: 1 });
        // Re-splits (font load, width change) must never replay a finished reveal.
        let played = false;
        const split = SplitText.create(el, {
          type: mode === "words" ? "words,lines" : "lines",
          mask: "lines",
          // Masks get the class "rv-line-mask"; globals.css gives them room for
          // descenders and italic overhang so tight headlines are never clipped.
          linesClass: "rv-line",
          autoSplit: true,
          // "auto": the element gets an aria-label with its full text and the split
          // fragments are hidden, so screen readers hear the heading once, whole.
          // ("hidden" would hide the heading itself from assistive tech.)
          aria: "auto",
          onSplit(self) {
            if (played) return;
            return gsap.from(mode === "words" ? self.words : self.lines, {
              onComplete: () => {
                played = true;
              },
              yPercent: 135,
              duration: mode === "words" ? 0.9 : 1.15,
              stagger: mode === "words" ? 0.018 : 0.09,
              delay,
              scrollTrigger: trigger,
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} data-reveal="" id={id}>
      {children}
    </Tag>
  );
}

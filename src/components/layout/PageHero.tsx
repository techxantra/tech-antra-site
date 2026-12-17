import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/** `wdth`/`wght` are kept for compatibility; `accent` or `outline` set a line in italic serif. */
export type HeroLine = { text: ReactNode; wdth?: number; wght?: number; outline?: boolean; accent?: boolean };

/**
 * Inner-page opening: a small label, a large quiet headline and a short
 * standfirst. Each page supplies its own composition through `aside`.
 */
export function PageHero({
  sheet,
  lines,
  intro,
  aside,
  className,
}: {
  sheet: string;
  lines: HeroLine[];
  intro: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden bg-canvas pt-36 pb-16 text-fg lg:pt-48 lg:pb-20", className)}>
      <div className="gutter relative">
        <p className="label text-subtle">{sheet}</p>
        <Reveal as="h1" immediate className="mt-8 text-display tracking-[-0.045em]">
          {lines.map((l, i) => (
            <span key={i} className={cn("block", (l.outline || l.accent) && "serif-accent")}>
              {l.text}
            </span>
          ))}
        </Reveal>
        <div className="mt-14 grid gap-10 border-t border-rule pt-8 lg:mt-20 lg:grid-cols-12">
          <div className="text-lead text-mute lg:col-span-6">{intro}</div>
          {aside && <div className="lg:col-span-5 lg:col-start-8">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/**
 * The shared page rhythm. Every content section on every page uses these,
 * so spacing, backgrounds and headings stay identical across the site.
 */

type Tone = "canvas" | "surface" | "dark";

export function Section({
  id,
  tone = "canvas",
  labelledBy,
  label,
  className,
  children,
}: {
  id?: string;
  tone?: Tone;
  /** id of the section's heading */
  labelledBy?: string;
  /** aria-label, when the section has no visible heading */
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      data-theme={tone === "dark" ? "dark" : undefined}
      className={cn(
        "scroll-mt-20 py-24 text-fg lg:py-32",
        tone === "surface" ? "bg-surface" : "bg-canvas",
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Eyebrow label, a large heading (one word may be set in serif via <em>), and an optional intro. */
export function SectionHeader({
  eyebrow,
  title,
  id,
  intro,
  size = "h1",
  className,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  id: string;
  intro?: ReactNode;
  size?: "h1" | "display";
  className?: string;
}) {
  return (
    <div className={cn("gutter grid gap-8 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-8">
        <p className="label text-subtle">{eyebrow}</p>
        <Reveal
          as="h2"
          id={id}
          mode="words"
          className={cn("mt-6 [&_em]:serif-accent", size === "display" ? "text-display" : "text-h1")}
        >
          {title}
        </Reveal>
      </div>
      {intro && <div className="max-w-md text-mute md:col-span-4 md:pb-2">{intro}</div>}
    </div>
  );
}

/** The site's one button shape: a pill, solid or outlined, with an arrow. */
export function PillLink({
  variant = "solid",
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: "solid" | "outline"; children: ReactNode }) {
  return (
    <Link
      {...props}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 rounded-full border px-6 py-3 text-[0.95rem] transition-colors duration-300",
        variant === "solid"
          ? "border-fg bg-fg text-canvas hover:border-accent-fill hover:bg-accent-fill hover:text-white"
          : "border-fg text-fg hover:bg-fg hover:text-canvas",
        className,
      )}
    >
      {children}
      <ArrowUpRight
        className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** A small uppercase label. */
export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("label", className)}>{children}</span>;
}

/** The section header band: a hairline with a quiet index and title. */
export function SectionMark({
  index,
  title,
  note,
  className,
}: {
  index: string;
  title: string;
  note?: string;
  className?: string;
}) {
  return (
    <div className={cn("gutter", className)} aria-hidden="true">
      <div className="h-px bg-rule" />
      <div className="mt-4 flex items-baseline justify-between gap-6">
        <span className="label text-subtle">
          ({index}) <span className="ml-2 text-fg">{title}</span>
        </span>
        {note && <span className="label hidden text-subtle sm:inline">{note}</span>}
      </div>
    </div>
  );
}

/** Text link with an arrow and a drawn underline. */
export function ArrowLink({
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { children: ReactNode }) {
  return (
    <Link {...props} className={cn("group inline-flex items-center gap-2", className)}>
      <span className="link-line">{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-[1.1em] shrink-0 transition-transform duration-300 ease-(--ease-expo) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={1.75}
      />
    </Link>
  );
}

/** Renders a company fact, as a link when it has an href. */
export function Fact({ value, href, className }: { value: string; href?: string; className?: string }) {
  return href ? (
    <a href={href} className={cn("link-draw", className)}>
      {value}
    </a>
  ) : (
    <span className={className}>{value}</span>
  );
}

/** Capability number tag, e.g. [04 HARDWARE]. */
export function CapTag({ number, name, className }: { number: string; name: string; className?: string }) {
  return (
    <span
      className={cn(
        "label inline-flex items-center gap-1.5 rounded-full border border-current/25 px-2.5 py-1 whitespace-nowrap",
        className,
      )}
    >
      <span className="opacity-50">{number}</span>
      {name}
    </span>
  );
}

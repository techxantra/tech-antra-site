import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Item = { href: string; title: string };

/** "Back to the overview" line shown above a detail page's title. */
export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-2 text-sm text-mute transition-colors hover:text-fg"
    >
      <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true" />
      {children}
    </Link>
  );
}

/** Previous / next between sibling detail pages, so a reader can keep going without returning to the index. */
export function Pager({ label, prev, next }: { label: string; prev: Item; next: Item }) {
  return (
    <nav aria-label={label} className="bg-canvas text-fg">
      <div className="gutter grid border-t border-rule sm:grid-cols-2">
        <Link
          href={prev.href}
          className="group flex min-h-28 flex-col justify-center gap-2 border-b border-rule py-8 sm:border-r sm:border-b-0 sm:pr-8"
        >
          <span className="label flex items-center gap-2 text-subtle">
            <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
          </span>
          <span className="text-h3 transition-transform duration-500 ease-(--ease-expo) group-hover:-translate-x-1">
            {prev.title}
          </span>
        </Link>
        <Link
          href={next.href}
          className="group flex min-h-28 flex-col justify-center gap-2 py-8 sm:items-end sm:pl-8 sm:text-right"
        >
          <span className="label flex items-center gap-2 text-subtle">
            Next <ArrowRight className="size-3.5" aria-hidden="true" />
          </span>
          <span className="text-h3 transition-transform duration-500 ease-(--ease-expo) group-hover:translate-x-1">
            {next.title}
          </span>
        </Link>
      </div>
    </nav>
  );
}

/** Wraps around: the first item's previous is the last. */
export function neighbours<T>(list: T[], index: number) {
  return { prev: list[(index - 1 + list.length) % list.length], next: list[(index + 1) % list.length] };
}

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const blocks: { lead: string; accent: string; tail?: string; body: string; href: string; cta: string }[] = [
  {
    lead: "One partner,",
    accent: "every",
    tail: "layer.",
    body: "Most organisations work with separate software agencies, hardware vendors, network contractors and AI consultants, often having to coordinate everything themselves. Techxantra brings these capabilities together through one integrated partner, with a single point of accountability.",
    href: "/what-we-do",
    cta: "What we do",
  },
  {
    lead: "Rooted in the",
    accent: "Northeast.",
    body: "Headquartered in Guwahati, close to the organisations of Northeast India, and set up to deliver for public bodies, institutions and businesses anywhere in the country.",
    href: "/about",
    cta: "About us",
  },
  {
    lead: "Systems,",
    accent: "not",
    tail: "purchases.",
    body: "We work out how the pieces fit before anything is bought or built. Specifications, architecture and documentation come first, so software, machines, networks and spaces behave as one.",
    href: "/solutions#integrated",
    cta: "See integrated solutions",
  },
];

/** Three quiet statements: a large two-line idea, a paragraph, a single way forward. */
export function Statements() {
  return (
    <section id="intro" aria-label="Who we are" className="scroll-mt-16 bg-canvas pb-12 text-fg lg:pb-20">
      {blocks.map((b, i) => (
        <article key={b.cta} className="gutter">
          <div className="grid gap-x-8 gap-y-8 border-t border-rule py-16 md:grid-cols-12 lg:py-28">
            <p className="label text-subtle md:col-span-2">({String(i + 1).padStart(2, "0")})</p>
            <Reveal as="h2" mode="words" className="text-h1 md:col-span-10 lg:col-span-6">
              {b.lead}{" "}
              <br />
              <Accent>{b.accent}</Accent>
              {b.tail && <> {b.tail}</>}
            </Reveal>
            <div className="flex flex-col justify-end gap-6 md:col-span-8 md:col-start-3 lg:col-span-4 lg:col-start-9">
              <p className="text-mute">{b.body}</p>
              <Link href={b.href} className="group inline-flex items-center gap-2 self-start text-[0.95rem]">
                <span className="link-line">{b.cta}</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

function Accent({ children }: { children: ReactNode }) {
  return <span className="serif-accent">{children}</span>;
}

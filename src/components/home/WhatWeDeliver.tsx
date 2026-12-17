import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities } from "@/content/capabilities";
import { PillLink, Section, SectionHeader } from "@/components/ui/Section";
import { capabilityHref } from "@/lib/routes";

/**
 * Home-page teaser for the seven service areas: a name and one line each,
 * linking to the area's own page.
 */
export function WhatWeDeliver() {
  return (
    <Section id="deliver" tone="surface" labelledBy="deliver-title">
      <SectionHeader
        eyebrow="Services"
        id="deliver-title"
        size="display"
        title={
          <>
            What we <em>deliver</em>
            <span className="text-accent">.</span>
          </>
        }
      />

      <ol className="gutter mt-14 grid gap-x-12 md:grid-cols-2 lg:mt-20">
        {capabilities.map((cap) => (
          <li key={cap.id} className="border-t border-rule">
            <Link
              href={capabilityHref(cap.id)}
              className="group/d grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-5 md:py-6"
            >
              <span className="label text-subtle">{cap.number}</span>
              <span className="transition-transform duration-700 ease-(--ease-expo) group-hover/d:translate-x-2">
                <span className="block text-[clamp(1.3rem,2vw,1.85rem)] leading-tight tracking-[-0.03em]">{cap.title}</span>
                <span className="mt-1.5 block text-sm text-mute">{cap.summary}</span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.25}
                className="size-5 self-start mt-1.5 text-subtle transition-all duration-500 ease-(--ease-expo) group-hover/d:translate-x-0.5 group-hover/d:-translate-y-0.5 group-hover/d:text-fg"
              />
            </Link>
          </li>
        ))}
      </ol>

      <div className="gutter mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 lg:mt-16">
        <PillLink href="/what-we-do" variant="outline">
          Explore what we do
        </PillLink>
        <Link href="/solutions#order" className="link-line text-[0.95rem]">
          Or order a service directly
        </Link>
      </div>
    </Section>
  );
}

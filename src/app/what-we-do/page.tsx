import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities } from "@/content/capabilities";
import { offers } from "@/content/offers";
import { capabilityHref } from "@/lib/routes";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { ContactCTA } from "@/components/home/ContactCTA";
import { NeedsIndex } from "@/components/home/NeedsIndex";
import { DomainIcon } from "@/components/ui/DomainIcon";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services: Software, AI, Marketing, Design & IT",
  description:
    "Seven service areas from one Guwahati partner: software, AI & automation, digital marketing, WhatsApp Business, design, IT infrastructure and office setup.",
  path: "/what-we-do",
});

/* The overview: seven service areas, one line each. The depth lives on each area's own page. */
export default function WhatWeDoPage() {
  return (
    <PageShell>
      <PageHero
        sheet="What we do"
        lines={[{ text: "Seven areas." }, { text: "One partner.", accent: true }]}
        intro={
          <p>
            From building your digital infrastructure to growing your digital presence, Techxantra brings technology,
            creativity and business solutions under one roof. Use one area on its own, or let them work together.
          </p>
        }
        aside={
          <p className="text-mute">
            Already know what you need?{" "}
            <Link href="/solutions#order" className="link-line text-fg">
              Order a service directly
            </Link>
            .
          </p>
        }
      />

      <section aria-label="Service areas" className="bg-canvas pb-24 text-fg lg:pb-32">
        <ol className="gutter">
          {capabilities.map((cap) => {
            const count = offers.filter((o) => o.capability === cap.id).length;
            return (
              <li key={cap.id} className="border-t border-rule last:border-b">
                <Link
                  href={capabilityHref(cap.id)}
                  className="group grid grid-cols-[2.75rem_1fr_auto] items-start gap-x-4 py-7 md:grid-cols-[3.5rem_minmax(0,5fr)_minmax(0,4fr)_auto] md:gap-x-8 md:py-9"
                >
                  <DomainIcon
                    id={cap.id}
                    className="mt-1 size-7 text-mute transition-colors duration-500 group-hover:text-fg md:size-8"
                  />
                  <span>
                    <span className="label block text-subtle">{cap.number}</span>
                    <span className="mt-2 block text-h3 transition-transform duration-700 ease-(--ease-expo) group-hover:translate-x-1.5">
                      {cap.title}
                    </span>
                    <span className="mt-2 block text-mute md:hidden">{cap.summary}</span>
                  </span>
                  <span className="hidden text-mute md:block">
                    {cap.summary}
                    {count > 0 && (
                      <span className="mt-3 block text-sm text-subtle">
                        {count} {count === 1 ? "service" : "services"} ready to order
                      </span>
                    )}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="mt-1 size-6 text-subtle transition-all duration-500 ease-(--ease-expo) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                  />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <NeedsIndex />
      <ContactCTA />
    </PageShell>
  );
}

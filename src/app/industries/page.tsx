import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/content/industries";
import { offerById } from "@/content/offers";
import { industryHref } from "@/lib/routes";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Technology for government and public sector (GeM registered), education, healthcare, enterprise, banking and financial services, retail, startups, and hospitality & F&B across Northeast India and India.",
  alternates: { canonical: "/industries" },
};

/* The overview: eight sectors as cards. Each sector's detail lives on its own page. */
export default function IndustriesPage() {
  return (
    <PageShell>
      <PageHero
        sheet="Who we serve"
        lines={[{ text: "Every sector" }, { text: "needs", accent: true }, { text: "systems." }]}
        intro={
          <p>
            The layers stay the same; the constraints change. A hospital needs uptime, a government office needs
            traceability, a hotel needs guests online in seconds. We design for the constraint first.
          </p>
        }
        aside={<p className="text-mute">Choose your sector to see what organisations like yours ask us for most.</p>}
      />

      <section aria-label="Sectors" className="bg-canvas pb-24 text-fg lg:pb-32">
        <ul className="gutter grid gap-px border-y border-rule bg-rule md:grid-cols-2">
          {industries.map((ind) => {
            const popular = ind.offers
              .map(offerById)
              .filter((o) => o != null)
              .slice(0, 3);
            return (
              <li key={ind.id} className="bg-canvas">
                <Link
                  href={industryHref(ind.id)}
                  className="group flex h-full flex-col gap-5 py-8 transition-colors duration-500 hover:bg-surface md:p-10"
                >
                  <span className="flex items-start justify-between gap-6">
                    <span>
                      <span className="label block text-subtle">{ind.number}</span>
                      <span className="mt-3 block text-h3 transition-transform duration-700 ease-(--ease-expo) group-hover:translate-x-1.5">
                        {ind.name}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className="mt-1 size-6 shrink-0 text-subtle transition-all duration-500 ease-(--ease-expo) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                    />
                  </span>
                  <span className="max-w-xl text-mute">{ind.context}</span>
                  {popular.length > 0 && (
                    <span className="mt-auto text-sm text-subtle">
                      Often asked for: {popular.map((o) => o.title).join(" · ")}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <ContactCTA />
    </PageShell>
  );
}

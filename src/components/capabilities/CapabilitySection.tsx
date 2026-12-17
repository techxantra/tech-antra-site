import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities, type Capability } from "@/content/capabilities";
import { solutionDomains, solutions } from "@/content/solutions";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/primitives";
import { PillLink } from "@/components/ui/Section";
import { offers } from "@/content/offers";
import { solutionHref } from "@/lib/routes";
import { BackLink } from "@/components/layout/DetailNav";
import { Sheet } from "./Sheet";
import { CapabilityVisual } from "./visuals";

const figureTitles: Record<Capability["id"], string> = {
  software: "Service architecture",
  ai: "Embedding field · unsupervised clustering",
  marketing: "Channel funnel · tracked growth",
  whatsapp: "Automated conversation · integrated flow",
  design: "Type, colour & component specification",
  hardware: "Infrastructure topology · live traffic",
  workplace: "Floor plan · device placement",
};

/**
 * One service area on its own page: title, the drawing, then the substance —
 * what can be ordered, services, deliverables, business value and how clients ask.
 */
export function CapabilitySection({ cap }: { cap: Capability }) {
  const figTitle = figureTitles[cap.id];
  const related = solutions.filter((s) => solutionDomains(s).includes(cap.id)).slice(0, 3);
  const orderable = offers.filter((o) => o.capability === cap.id);

  return (
    <section
      aria-labelledby={`${cap.id}-title`}
      className="bg-canvas pt-28 pb-24 text-fg lg:pt-36 lg:pb-32"
    >
      <div className="gutter">
        {/* Title block */}
        <div className="grid gap-8 border-b border-rule pb-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <BackLink href="/what-we-do">All services</BackLink>
            <p className="label mt-8 text-subtle">
              Service area {cap.number} / {String(capabilities.length).padStart(2, "0")}
            </p>
            <Reveal as="h1" id={`${cap.id}-title`} immediate className="mt-6 max-w-[18ch] text-h1">
              {cap.title}
            </Reveal>
          </div>
          <p className="serif-accent text-h3 text-mute md:col-span-4">{cap.kicker}</p>
        </div>

        {/* Drawing + introduction */}
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Sheet fig={cap.number} title={figTitle} className="[--sheet-bg:var(--color-canvas)]">
              <CapabilityVisual id={cap.id} />
            </Sheet>
          </div>
          <div className="flex flex-col lg:col-span-5">
            <p className="text-lead">{cap.intro}</p>
            <div className="mt-8 border-t border-rule pt-6">
              <h2 className="label mb-4 text-subtle">Clients come to us for</h2>
              <ul className="space-y-2">
                {cap.requests.map((r) => (
                  <li key={r} className="serif-accent text-xl">
                    &ldquo;{r}&rdquo;
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto pt-10">
              <PillLink href={`/contact?type=${cap.enquiry}`}>
                Discuss {cap.short === "AI" ? "an AI project" : cap.short.toLowerCase()}
              </PillLink>
            </div>
          </div>
        </div>

        {/* Ready to order */}
        {orderable.length > 0 && (
          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <h2 className="label text-subtle lg:col-span-3">Ready to order</h2>
            <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-9">
              {orderable.map((o) => (
                <li key={o.id} className="border-t border-rule">
                  <Link href={`/contact?offer=${o.id}`} className="group flex min-h-14 items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block text-lg">{o.title}</span>
                      <span className="block text-sm text-mute">{o.quoted}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1 text-sm text-mute transition-colors group-hover:text-fg">
                      Quote
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Services */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <h2 className="label text-subtle lg:col-span-3">Services</h2>
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-9">
            {cap.services.map((s, i) => (
              <div key={s.name} className="border-t border-rule py-5">
                <dt className="flex items-baseline gap-3 text-xl font-medium">
                  <span className="label text-subtle">
                    {cap.number}.{i + 1}
                  </span>
                  {s.name}
                </dt>
                <dd className="mt-2 pl-12 text-mute">{s.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Catalogue: the systems clients most often ask for, by sector */}
        {cap.catalogue && (
          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <h2 className="label text-subtle">Systems we build</h2>
              <p className="mt-4 max-w-xs text-sm text-mute">
                Adapted to how you work, not sold as a fixed box. Don&rsquo;t see yours? Most requests are a variation of
                these.
              </p>
              <Link href={`/contact?type=${cap.enquiry}`} className="link-line mt-6 inline-block text-sm">
                Ask about a system
              </Link>
            </div>
            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
              {cap.catalogue.map((g) => (
                <div key={g.group}>
                  <h3 className="border-b border-fg/50 pb-2 text-xl">{g.group}</h3>
                  <ul>
                    {g.items.map((item) => (
                      <li key={item} className="border-b border-rule py-2.5 text-sm text-mute">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Deliverables + value */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:col-start-4">
            <h2 className="label mb-4 text-subtle">What you receive</h2>
            <ul className="border-t border-rule">
              {cap.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-3 border-b border-rule py-2.5 text-sm">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent-fill" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h2 className="label mb-4 text-subtle">Why it matters</h2>
            <ul className="space-y-5">
              {cap.value.map((v) => (
                <li key={v.title}>
                  <p className="text-lg font-medium">{v.title}</p>
                  <p className="mt-1 text-sm text-mute">{v.detail}</p>
                </li>
              ))}
            </ul>
            {related.length > 0 && (
              <div className="mt-8">
                <h2 className="label mb-3 text-subtle">Part of</h2>
                <ul className="space-y-1.5">
                  {related.map((s) => (
                    <li key={s.id}>
                      <ArrowLink href={solutionHref(s.id)} className="text-sm">
                        {s.short}
                      </ArrowLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

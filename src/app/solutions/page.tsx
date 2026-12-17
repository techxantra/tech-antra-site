import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { solutionDomains, solutions } from "@/content/solutions";
import { capabilityById } from "@/content/capabilities";
import { industries } from "@/content/industries";
import { offers } from "@/content/offers";
import { site } from "@/content/site";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { SolutionKit } from "@/components/solutions/SolutionKit";
import { OfferCatalogue } from "@/components/solutions/OfferCatalogue";
import { OpenOnHash } from "@/components/solutions/OpenOnHash";
import { ContactCTA } from "@/components/home/ContactCTA";
import { PillLink, Section, SectionHeader } from "@/components/ui/Section";
import { capabilityHref, industryHref } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Order laptops, servers, office networks, meeting rooms, websites, apps, ERP, AI assistants, WhatsApp Business and marketing, or plan a complete solution: enterprise IT, office deployment, AI operations, public-sector and campus technology.",
  alternates: { canonical: "/solutions" },
};

const steps = [
  { name: "Tell us what you need", detail: "Choose a service below, or describe the problem in your own words." },
  { name: "We confirm the scope", detail: "A short call or site visit where it matters, then a written quote." },
  { name: "We deliver", detail: "Supplied, built, installed and tested on the schedule we agreed." },
  { name: "We stay on", detail: "Handover, training and support after go-live." },
];

export default function SolutionsPage() {
  return (
    <PageShell>
      <OpenOnHash />
      <PageHero
        sheet="Solutions"
        lines={[{ text: "Order what you need," }, { text: "or plan the whole" }, { text: "system.", accent: true }]}
        intro={
          <p>
            Pick a single service and get a quote, or bring us a bigger problem and we&rsquo;ll combine the layers it
            needs. Every request reaches the team that delivers it.
          </p>
        }
        aside={
          <ul className="border-t border-rule">
            {[
              { href: "#order", label: "Order a service", note: `${offers.length} services` },
              { href: "#integrated", label: "Integrated solutions", note: `${solutions.length} blueprints` },
              { href: "#how", label: "How ordering works", note: "4 steps" },
            ].map((l) => (
              <li key={l.href} className="border-b border-rule">
                <a href={l.href} className="group flex items-baseline justify-between gap-4 py-3.5">
                  <span className="link-draw">{l.label}</span>
                  <span className="label text-subtle">{l.note}</span>
                </a>
              </li>
            ))}
          </ul>
        }
      />

      {/* Order a service */}
      <Section id="order" tone="surface" labelledBy="order-title">
        <SectionHeader
          eyebrow="Order a service"
          id="order-title"
          title={
            <>
              What you can <em>order</em>
            </>
          }
          intro={
            <p>
              Choose a service to open the enquiry form with it already selected.
            </p>
          }
        />
        <div className="mt-14">
          <OfferCatalogue />
        </div>
        <div className="gutter mt-12">
          <p className="flex max-w-3xl items-start gap-3 border-l border-accent-fill py-1 pl-4 text-sm text-mute">
            <span>
              <span className="label block text-fg">For government buyers</span>
              {site.gem.detail}
            </span>
          </p>
        </div>
      </Section>

      {/* Integrated solutions */}
      <Section id="integrated" labelledBy="integrated-title">
        <SectionHeader
          eyebrow="Bigger projects"
          id="integrated-title"
          title={
            <>
              Integrated <em>solutions</em>
            </>
          }
          intro={
            <p>
              Six projects organisations bring to us again and again. Open one to see everything it takes. Every
              numbered part can also be ordered on its own.
            </p>
          }
        />
        <ol className="gutter mt-14">
          {solutions.map((s, idx) => {
            const sectors = industries.filter((ind) => ind.solutions.includes(s.id));
            return (
              <li key={s.id} id={s.id} className="scroll-mt-24 border-t border-rule last:border-b">
                <details className="group/sol" open={idx === 0}>
                  <summary className="grid cursor-pointer list-none grid-cols-[3rem_1fr_auto] items-center gap-4 py-7 md:grid-cols-[5rem_1fr_auto] md:py-9 [&::-webkit-details-marker]:hidden">
                    <span className="label text-subtle">{s.number}</span>
                    <span className="text-[clamp(1.4rem,2.6vw,2.4rem)] leading-tight tracking-[-0.03em]">{s.title}</span>
                    <span
                      aria-hidden="true"
                      className="flex size-11 items-center justify-center rounded-full border border-fg/50 transition-[transform,background-color,color] duration-500 ease-(--ease-expo) group-open/sol:rotate-45 group-open/sol:bg-fg group-open/sol:text-canvas"
                    >
                      <Plus className="size-4" />
                    </span>
                  </summary>

                  <div className="pb-14 md:pl-[5rem]">
                    <SolutionKit id={s.id} title={s.title} />

                    <div className="mt-16 grid gap-12 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <h3 className="label mb-3 text-subtle">Services combined</h3>
                        <ul className="flex flex-wrap gap-2">
                          {solutionDomains(s).map((id) => (
                            <li key={id}>
                              <Link
                                href={capabilityHref(id)}
                                className="inline-flex min-h-9 items-center rounded-full border border-fg/50 px-3.5 text-sm transition-colors hover:bg-fg hover:text-canvas"
                              >
                                {capabilityById(id).title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-7">
                        <div className="grid gap-8 sm:grid-cols-2">
                          <div>
                            <h3 className="label mb-3 text-subtle">The situation</h3>
                            <p className="text-mute">{s.situation}</p>
                          </div>
                          <div>
                            <h3 className="label mb-3 text-subtle">Our approach</h3>
                            <p>{s.approach}</p>
                          </div>
                        </div>

                        <h3 className="label mt-12 mb-4 text-subtle">Delivery sequence</h3>
                        {/* A timeline: down the page on phones, across on wider screens. */}
                        <ol className="ml-[5px] grid sm:ml-0 sm:auto-cols-fr sm:grid-flow-col sm:gap-5">
                          {s.phases.map((p, k) => (
                            <li
                              key={p.name}
                              className="relative border-l border-rule pb-7 pl-6 last:border-transparent last:pb-0 sm:border-t sm:border-l-0 sm:pt-6 sm:pb-0 sm:pl-0 sm:last:border-rule"
                            >
                              <span
                                aria-hidden="true"
                                className="absolute top-0 -left-[5px] size-2.5 rounded-full bg-fg sm:-top-[5px] sm:left-0"
                              />
                              <span className="label -mt-1 block text-subtle sm:mt-0">Step {k + 1}</span>
                              <span className="mt-1.5 block text-lg font-medium">{p.name}</span>
                              <span className="mt-1 block text-sm text-mute">{p.detail}</span>
                            </li>
                          ))}
                        </ol>

                        <h3 className="label mt-12 mb-4 text-subtle">Outcomes</h3>
                        <ul className="border-t border-rule">
                          {s.outcomes.map((o) => (
                            <li key={o} className="border-b border-rule py-3">
                              {o}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                          <PillLink href={`/contact?solution=${s.id}`}>
                            Plan this with us<span className="sr-only">: {s.title}</span>
                          </PillLink>
                          {sectors.length > 0 && (
                            <p className="text-sm text-mute">
                              Common in{" "}
                              {sectors.map((x, i) => (
                                <span key={x.id}>
                                  {i > 0 && ", "}
                                  <Link href={industryHref(x.id)} className="link-line text-fg">
                                    {x.short}
                                  </Link>
                                </span>
                              ))}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </details>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* How ordering works */}
      <Section id="how" tone="surface" labelledBy="how-title">
        <SectionHeader
          eyebrow="How ordering works"
          id="how-title"
          title={
            <>
              From request to <em>handover</em>
            </>
          }
        />
        <ol className="gutter mt-14 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((st, i) => (
            <li key={st.name} className="flex min-h-52 flex-col bg-surface p-6 lg:p-8">
              <span className="text-[3.5rem] leading-none tracking-[-0.05em]">{i + 1}</span>
              <h3 className="mt-auto pt-8 text-xl font-medium">{st.name}</h3>
              <p className="mt-2 text-sm text-mute">{st.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <ContactCTA />
    </PageShell>
  );
}

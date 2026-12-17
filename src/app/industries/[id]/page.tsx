import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { offerById } from "@/content/offers";
import { site } from "@/content/site";
import { industryHref, solutionHref } from "@/lib/routes";
import { PageShell } from "@/components/layout/PageShell";
import { BackLink, Pager, neighbours } from "@/components/layout/DetailNav";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Topography } from "@/components/wave/Topography";
import { MaskReveal } from "@/components/ui/MaskReveal";
import { Reveal } from "@/components/ui/Reveal";
import { PillLink } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";


export function generateStaticParams() {
  return industries.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[id]">): Promise<Metadata> {
  const { id } = await params;
  const ind = industries.find((i) => i.id === id);
  if (!ind) return {};
  return pageMetadata({
    title: `Technology for ${ind.name}`,
    description: `${ind.context} What Techxantra delivers for ${ind.short.toLowerCase()} across Northeast India and India.`,
    path: industryHref(ind.id),
  });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[id]">) {
  const { id } = await params;
  const index = industries.findIndex((i) => i.id === id);
  if (index < 0) notFound();
  const ind = industries[index];
  const { prev, next } = neighbours(industries, index);
  const related = solutions.filter((s) => ind.solutions.includes(s.id));
  const popular = ind.offers.map(offerById).filter((o) => o != null);

  return (
    <PageShell>
      <JsonLd data={breadcrumbs([{ name: "Industries", path: "/industries" }, { name: ind.name, path: industryHref(ind.id) }])} />
      <section aria-labelledby="industry-title" className="bg-canvas pt-28 pb-24 text-fg lg:pt-36 lg:pb-32">
        <div className="gutter">
          <BackLink href="/industries">All industries</BackLink>
          <p className="label mt-8 text-subtle">
            Industry {ind.number} / {String(industries.length).padStart(2, "0")}
          </p>
          <Reveal as="h1" id="industry-title" immediate className="mt-6 max-w-5xl text-h1">
            {ind.name}
          </Reveal>
        </div>

        <div className="gutter mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-lead">{ind.context}</p>
            {ind.note && (
              <p className="mt-8 border-l border-accent-fill py-1 pl-4 text-sm">
                <span className="label block text-fg">{ind.note.title}</span>
                <span className="text-mute">{ind.note.detail}</span>
              </p>
            )}
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div>
                <h2 className="label mb-3 text-subtle">Typical requirements</h2>
                <ul className="border-t border-rule">
                  {ind.needs.map((n) => (
                    <li key={n} className="border-b border-rule py-2.5 text-sm text-mute">
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="label mb-3 text-subtle">What we deliver</h2>
                <ul className="border-t border-rule">
                  {ind.deliver.map((d) => (
                    <li key={d} className="border-b border-rule py-2.5 text-sm">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* The sector's own terrain: decoration only */}
          <figure aria-hidden="true" className="hidden lg:col-span-5 lg:col-start-8 lg:block">
            <MaskReveal className="aspect-[4/5] border border-rule bg-canvas">
              <div className="relative size-full">
                <Topography
                  seed={ind.seed}
                  t={1 + (ind.seed % 7)}
                  rows={40}
                  dots={index % 2 === 1}
                  intensity={2.2}
                  className="absolute inset-0 size-full"
                />
              </div>
            </MaskReveal>
          </figure>
        </div>

        {/* What this sector orders, and the bigger solutions it uses */}
        <div className="gutter mt-20 grid gap-12 border-t border-rule pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="label mb-4 text-subtle">Most requested by {ind.short.toLowerCase()}</h2>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {popular.map((o) => (
                <li key={o.id} className="border-t border-rule">
                  <Link
                    href={`/contact?offer=${o.id}&sector=${ind.id}`}
                    className="group flex min-h-14 items-center justify-between gap-4 py-3"
                  >
                    <span>
                      <span className="block text-lg">{o.title}</span>
                      <span className="block text-sm text-mute">{o.quoted}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1 text-sm text-mute transition-colors group-hover:text-fg">
                      Quote<span className="sr-only">: {o.title}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            {related.length > 0 && (
              <>
                <h2 className="label mb-4 text-subtle">Related solutions</h2>
                <ul className="space-y-2">
                  {related.map((s) => (
                    <li key={s.id}>
                      <Link href={solutionHref(s.id)} className="link-line">
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <PillLink href={`/contact?sector=${ind.id}`} className="mt-8">
              Talk to us about {ind.short.toLowerCase()}
            </PillLink>
            {ind.id === "government" && <p className="mt-4 text-sm text-mute">{site.gem.long}.</p>}
          </div>
        </div>
      </section>

      <Pager
        label="Other industries"
        prev={{ href: industryHref(prev.id), title: prev.name }}
        next={{ href: industryHref(next.id), title: next.name }}
      />
      <ContactCTA />
    </PageShell>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { capabilities, type CapabilityId } from "@/content/capabilities";
import { process } from "@/content/home";
import { site } from "@/content/site";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { ContactCTA } from "@/components/home/ContactCTA";
import { RegionDiagram } from "@/components/about/RegionDiagram";
import { DomainIcon } from "@/components/ui/DomainIcon";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { capabilityHref } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us · IT Company in Guwahati, Assam",
  description:
    "Techxantra is a technology partner in Guwahati, Assam, bringing software, AI, design and IT infrastructure together for organisations across Northeast India.",
  path: "/about",
});

const disciplines: { cap: CapabilityId; role: string; does: string }[] = [
  { cap: "software", role: "Software engineers", does: "Architecture, applications, integrations" },
  { cap: "ai", role: "AI & data engineers", does: "Models, pipelines, analytics, automation" },
  { cap: "marketing", role: "Growth & content", does: "Strategy, SEO, campaigns, creative production" },
  { cap: "whatsapp", role: "Communication specialists", does: "WhatsApp Business, chatbots, notifications" },
  { cap: "design", role: "Designers", does: "Research, interfaces, brand, design systems" },
  { cap: "hardware", role: "Hardware & network engineers", does: "Specification, cabling, security, servers" },
  { cap: "workplace", role: "Procurement & deployment", does: "Sourcing, installation, supplies, ongoing care" },
] as const;

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        sheet="About Techxantra"
        lines={[
          { text: "Built in" },
          { text: "the Northeast." },
          { text: "For India.", accent: true },
        ]}
        intro={
          <p>
            We are a technology partner with an engineering mindset and a designer&rsquo;s eye, based in{" "}
            {site.location.city}, {site.location.state}, and built to take organisations from an idea to a fully
            operational technology ecosystem.
          </p>
        }
      />

      {/* Manifesto */}
      <Section tone="surface" labelledBy="manifesto-title">
        <SectionHeader eyebrow="What we believe" id="manifesto-title" title={<>Technology works <em>as a whole</em>.</>} />
        <div className="gutter mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12">
          <p className="text-h3 lg:col-span-5">
            The room, the machine, the network, the software, the intelligence and the interface. Value only appears
            when they work together.
          </p>
          <div className="grid gap-8 text-lead text-mute md:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <p>
              Most organisations buy technology one piece at a time, from different vendors who never meet. The result
              is gaps nobody owns. We exist to close those gaps: one team that can draw the whole system and then build
              every part of it.
            </p>
            <p>
              That means engineers who understand design, designers who understand infrastructure, and deployment teams
              who understand the software running on what they install. Innovation, for us, is that integration done
              well.
            </p>
          </div>
        </div>
      </Section>

      {/* Presence */}
      <Section labelledBy="presence-title">
        <div className="gutter grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-subtle">
              Presence · {site.location.lat}° N, {site.location.lng}° E
            </p>
            <Reveal as="h2" id="presence-title" mode="words" className="mt-6 text-h1 [&_em]:serif-accent">
              Rooted here.{" "}
              <br />
              <em>Reaching further.</em>
            </Reveal>
            <p className="mt-8 text-lead text-mute">
              {site.location.city} is the gateway to Northeast India. Being here means we can be on site quickly for
              organisations across the region, and we bring the same standards,
              documentation and accountability to clients everywhere else in India.
            </p>
            <h3 className="label mt-10 text-subtle">On site across all eight Northeast states</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {site.serviceArea.northeast.map((p) => (
                <li key={p} className="rounded-full border border-fg/40 px-3 py-1 text-sm">
                  {p}
                </li>
              ))}
            </ul>
            <h3 className="label mt-6 text-subtle">And beyond the region</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {site.serviceArea.beyond.map((p) => (
                <li key={p} className="rounded-full border border-fg/40 px-3 py-1 text-sm">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="text-fg lg:col-span-6 lg:col-start-7">
            <RegionDiagram />
          </div>
        </div>
      </Section>

      {/* Disciplines */}
      <Section tone="surface" labelledBy="team-title">
        <SectionHeader
          eyebrow="Under one roof · Seven disciplines"
          id="team-title"
          title={<>A multidisciplinary team, <em>organised</em> as one.</>}
        />
        <ul className="gutter mt-14 grid gap-x-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {disciplines.map((d) => {
            const cap = capabilities.find((c) => c.id === d.cap)!;
            return (
              <li key={d.role} className="border-t border-rule">
                <Link href={capabilityHref(cap.id)} className="group flex h-full gap-5 py-6">
                  <DomainIcon id={cap.id} className="size-7 shrink-0 text-mute transition-colors group-hover:text-fg" />
                  <span>
                    <span className="label block text-subtle">
                      {cap.number} · {cap.short}
                    </span>
                    <span className="mt-2 block text-h3 group-hover:underline group-hover:underline-offset-4">
                      {d.role}
                    </span>
                    <span className="mt-2 block text-mute">{d.does}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Process */}
      <Section labelledBy="process-title">
        <SectionHeader
          eyebrow="How we work · Five stages"
          id="process-title"
          title={
            <>
              Listen. Map. Engineer.{" "}
              <br />
              Deploy. <em>Sustain.</em>
            </>
          }
        />
        <ol className="gutter mt-14 grid gap-x-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5">
          {process.map((p, i) => (
            <li key={p.name} className="flex flex-col border-t border-rule pt-6 pb-10">
              <span className="serif-accent text-[3.5rem] leading-none text-subtle" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-8 text-xl">
                <span className="sr-only">Stage {i + 1}: </span>
                {p.name}
              </h3>
              <p className="mt-2 text-sm text-mute">{p.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <ContactCTA />
    </PageShell>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { capabilities } from "@/content/capabilities";
import { capabilityHref } from "@/lib/routes";
import { PageShell } from "@/components/layout/PageShell";
import { CapabilitySection } from "@/components/capabilities/CapabilitySection";
import { Pager, neighbours } from "@/components/layout/DetailNav";
import { ContactCTA } from "@/components/home/ContactCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, breadcrumbs, orgId, pageMetadata } from "@/lib/seo";


export function generateStaticParams() {
  return capabilities.map((c) => ({ id: c.id }));
}

const find = (id: string) => capabilities.find((c) => c.id === id);

export async function generateMetadata({ params }: PageProps<"/what-we-do/[id]">): Promise<Metadata> {
  const cap = find((await params).id);
  if (!cap) return {};
  return pageMetadata({
    title: `${cap.title} in Guwahati, Assam`,
    description: `${cap.summary} ${cap.kicker} From Techxantra, Guwahati, Assam, delivering across India.`,
    path: capabilityHref(cap.id),
  });
}

export default async function CapabilityPage({ params }: PageProps<"/what-we-do/[id]">) {
  const { id } = await params;
  const index = capabilities.findIndex((c) => c.id === id);
  if (index < 0) notFound();
  const cap = capabilities[index];
  const { prev, next } = neighbours(capabilities, index);
  const path = capabilityHref(cap.id);

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: cap.title,
    serviceType: cap.title,
    description: `${cap.summary} ${cap.intro}`,
    url: absoluteUrl(path),
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "India" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: cap.title,
      itemListElement: cap.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.detail },
      })),
    },
  };

  return (
    <PageShell>
      <JsonLd data={service} />
      <JsonLd data={breadcrumbs([{ name: "What we do", path: "/what-we-do" }, { name: cap.title, path }])} />
      <CapabilitySection cap={cap} />
      <Pager
        label="Other service areas"
        prev={{ href: capabilityHref(prev.id), title: prev.title }}
        next={{ href: capabilityHref(next.id), title: next.title }}
      />
      <ContactCTA />
    </PageShell>
  );
}

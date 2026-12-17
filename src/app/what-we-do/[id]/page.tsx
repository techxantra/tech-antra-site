import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { capabilities } from "@/content/capabilities";
import { capabilityHref } from "@/lib/routes";
import { PageShell } from "@/components/layout/PageShell";
import { CapabilitySection } from "@/components/capabilities/CapabilitySection";
import { Pager, neighbours } from "@/components/layout/DetailNav";
import { ContactCTA } from "@/components/home/ContactCTA";


export function generateStaticParams() {
  return capabilities.map((c) => ({ id: c.id }));
}

const find = (id: string) => capabilities.find((c) => c.id === id);

export async function generateMetadata({ params }: PageProps<"/what-we-do/[id]">): Promise<Metadata> {
  const cap = find((await params).id);
  if (!cap) return {};
  return {
    title: cap.title,
    description: `${cap.summary} ${cap.kicker} From Techxantra, Guwahati, Assam, delivering across India.`,
    alternates: { canonical: capabilityHref(cap.id) },
  };
}

export default async function CapabilityPage({ params }: PageProps<"/what-we-do/[id]">) {
  const { id } = await params;
  const index = capabilities.findIndex((c) => c.id === id);
  if (index < 0) notFound();
  const cap = capabilities[index];
  const { prev, next } = neighbours(capabilities, index);

  return (
    <PageShell>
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

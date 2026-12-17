import { PageShell } from "@/components/layout/PageShell";
import { Hero } from "@/components/home/Hero";
import { Statements } from "@/components/home/Statements";
import { WhatWeDeliver } from "@/components/home/WhatWeDeliver";
import { ContactCTA } from "@/components/home/ContactCTA";

/* A short front door: who we are, what we deliver, how to start.
   Detail lives on its own pages — What we do, Solutions, Industries, About. */
export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <Statements />
      <WhatWeDeliver />
      <ContactCTA />
    </PageShell>
  );
}

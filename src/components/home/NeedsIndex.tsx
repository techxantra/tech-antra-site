import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { needs } from "@/content/home";
import { capabilityById } from "@/content/capabilities";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { capabilityHref } from "@/lib/routes";

/**
 * "I'm looking for…" — the commercial shortcut. Each line opens the capability
 * that delivers it; "Quote" opens the enquiry form with that service selected.
 */
export function NeedsIndex() {
  return (
    <Section id="find" tone="surface" labelledBy="find-title">
      <div className="gutter grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="label text-subtle">Find what you need</p>
            <Reveal as="h2" id="find-title" mode="words" className="mt-6 text-h1">
              I&rsquo;m looking <span className="serif-accent">for</span>&hellip;
            </Reveal>
            <p className="mt-6 max-w-sm text-mute">
              Know what you need? Go straight to it, or ask for a quote with the service already filled in.
            </p>
          </div>
        </div>

        <ul className="lg:col-span-8">
          {needs.map((need) => {
            const cap = capabilityById(need.capability);
            return (
              <li key={need.label} className="group relative border-t border-rule last:border-b">
                <div className="grid grid-cols-[1fr_auto] items-center gap-4 py-5 md:grid-cols-[1fr_9rem_auto] md:py-6">
                  <Link
                    href={capabilityHref(cap.id)}
                    className="text-[clamp(1.2rem,2vw,1.75rem)] leading-tight tracking-[-0.025em] transition-transform duration-500 ease-(--ease-expo) group-hover:translate-x-2"
                  >
                    {need.label}
                  </Link>
                  <span className="label hidden text-subtle md:block">{cap.short}</span>
                  <Link
                    href={`/contact?offer=${need.offer}`}
                    className="flex min-h-10 items-center gap-1.5 rounded-full border border-fg/50 px-4 py-2 text-sm transition-colors hover:border-fg hover:bg-fg hover:text-canvas"
                  >
                    Quote<span className="sr-only">: {need.label}</span> <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";

/** The conversion moment: one oversized line, an email address and a round button. Nothing else competes. */
export function ContactCTA({ index }: { index?: string }) {
  return (
    <section
      data-theme="dark"
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-canvas pt-24 pb-24 text-fg lg:pt-36 lg:pb-32"
    >
      <div className="gutter grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-9">
          <p className="label text-subtle">{index ? `${index} · ` : ""}Start a project</p>
          <Reveal as="h2" id="cta-title" mode="words" className="mt-6 text-display">
            Tell us what{" "}
            <br />
            you&rsquo;re <span className="serif-accent">building</span> next<span className="text-accent">.</span>
          </Reveal>
          <p className="mt-8 max-w-lg text-lead text-mute">
            A product, a platform, fifty laptops or a whole new office: one conversation is enough to start. Write to{" "}
            <a href={site.contact.emailHref} className="link-line text-fg">
              {site.contact.email}
            </a>{" "}
            or use the form.
          </p>
        </div>

        <div className="flex lg:col-span-3 lg:justify-end">
          <Magnetic>
            <Link
              href="/contact"
              className="group relative flex size-40 items-center justify-center rounded-full bg-fg text-canvas transition-colors duration-500 hover:bg-accent-fill hover:text-white sm:size-48"
            >
              <span className="flex flex-col items-center gap-2 text-center text-[0.95rem]">
                <ArrowUpRight
                  className="size-7 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                Contact us
              </span>
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

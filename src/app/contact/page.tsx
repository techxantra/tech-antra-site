import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/content/site";
import { PageShell } from "@/components/layout/PageShell";
import { EnquiryForm, EnquiryFormWithParams } from "@/components/contact/EnquiryForm";
import { Fact } from "@/components/ui/primitives";
import { PhoneReveal, WhatsAppLink } from "@/components/ui/ProtectedPhone";
import { LocalClock } from "@/components/ui/LocalClock";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us · Project Enquiries & Quotes",
  description:
    "Contact Techxantra in Guwahati, Assam for software, AI, website, IT hardware, networking and office setup enquiries. Email, call or WhatsApp us, Mon–Sat.",
  path: "/contact",
});

const channels = [
  { icon: Phone, label: "Call", value: <PhoneReveal className="text-lg" /> },
  { icon: MessageCircle, label: "WhatsApp", value: <WhatsAppLink className="text-lg" /> },
  { icon: Mail, label: "Email", value: <Fact value={site.contact.email} href={site.contact.emailHref} className="text-lg" /> },
];

export default function ContactPage() {
  return (
    <PageShell>
      <section aria-labelledby="contact-title" className="bg-canvas pt-36 pb-24 text-fg lg:pt-48 lg:pb-32">
        <div className="gutter">
          <p className="label text-subtle">Contact</p>
          <Reveal as="h1" immediate id="contact-title" className="mt-8 text-display tracking-[-0.045em]">
            <span className="block">Start a</span>
            <span className="serif-accent block">conversation.</span>
          </Reveal>
        </div>

        <div className="gutter mt-14 grid gap-16 border-t border-rule pt-10 lg:mt-20 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-lead text-mute">
                Whether you need a software solution, hardware procurement, IT infrastructure, AI consulting or a
                complete workplace setup, tell us what you&rsquo;re looking for. Our team will connect you with the
                right solution.
              </p>

              <ul className="mt-10 border-t border-rule">
                {channels.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex min-h-14 items-center gap-4 border-b border-rule py-3">
                    <Icon className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                    <span className="label w-20 text-subtle">{label}</span>
                    {value}
                  </li>
                ))}
                <li className="flex items-start gap-4 border-b border-rule py-4">
                  <MapPin className="mt-1 size-4 shrink-0 text-subtle" aria-hidden="true" />
                  <span className="label w-20 pt-1 text-subtle">Office</span>
                  <span>
                    {site.location.city}, {site.location.state}
                    <br />
                    <span className="text-mute">{site.location.region} · Delivering across India</span>
                  </span>
                </li>
              </ul>

              <dl className="mt-8 grid grid-cols-[minmax(0,1fr)_auto] gap-6">
                <div>
                  <dt className="label text-subtle">Hours</dt>
                  <dd className="mt-1 whitespace-nowrap">
                    <Fact value={site.contact.hours} />
                  </dd>
                </div>
                <div>
                  <dt className="label text-subtle">Local time</dt>
                  <dd className="mt-1 tabular-nums">
                    <LocalClock />
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          <div className="relative lg:col-span-7 lg:col-start-6">
            <Suspense fallback={<EnquiryForm />}>
              <EnquiryFormWithParams />
            </Suspense>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

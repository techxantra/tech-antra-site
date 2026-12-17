import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} handles the information you share through this website: what we collect, why, and your rights.`,
  path: "/privacy",
});

/*
 * Plain-language privacy notice describing what this website actually does.
 * Have it reviewed before launch, and update it if you add analytics, chat
 * widgets or any other service that collects data.
 */
const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "What we collect",
    body: (
      <p>
        Only what you choose to send us through the contact form: your name, your email address and/or phone number,
        your message, the topics you select, and which service or sector page you came from, if any. We do not
        collect anything else about you.
      </p>
    ),
  },
  {
    title: "Why we use it",
    body: (
      <p>
        To respond to your enquiry and, if you go ahead, to discuss and deliver the work you asked about. We do not use
        it for advertising, and we never sell or rent it to anyone.
      </p>
    ),
  },
  {
    title: "How it reaches us",
    body: (
      <p>
        Your message is delivered to our team&rsquo;s inbox through an email service provider. It is kept for as long
        as needed to respond and to maintain a record of our business correspondence, after which it is deleted.
      </p>
    ),
  },
  {
    title: "Cookies and tracking",
    body: (
      <p>
        This website does not use tracking cookies or analytics. It stores one setting in your own browser, whether
        you have paused motion and animation, and nothing else. You can clear it at any time from your browser.
      </p>
    ),
  },
  {
    title: "Your rights",
    body: (
      <p>
        In line with India&rsquo;s Digital Personal Data Protection Act, 2023, you can ask us what information we hold
        about you, ask us to correct or delete it, or withdraw your consent. Write to us and we will act on your
        request.
      </p>
    ),
  },
  {
    title: "Contact",
    body: (
      <p>
        {site.name}, {site.location.city}, {site.location.state}, {site.location.country}.{" "}
        <a href={site.contact.emailHref} className="link-line text-fg">
          {site.contact.email}
        </a>
        . You can also reach us through the{" "}
        <Link href="/contact" className="link-line text-fg">
          contact page
        </Link>
        .
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHero
        sheet="Privacy Policy"
        lines={[{ text: "Your details," }, { text: "kept simple.", accent: true }]}
        intro={<p>What happens to the information you share with us through this website, in plain language.</p>}
        aside={<p className="text-sm text-subtle">Last updated 16 December 2026</p>}
      />
      <Section labelledBy="privacy-title" className="pt-10 lg:pt-12">
        <h2 id="privacy-title" className="sr-only">
          Privacy details
        </h2>
        <div className="gutter">
          <dl className="max-w-3xl border-t border-rule">
            {sections.map((s) => (
              <div key={s.title} className="grid gap-2 border-b border-rule py-8 md:grid-cols-[14rem_1fr] md:gap-10">
                <dt className="text-xl">{s.title}</dt>
                <dd className="text-lead text-mute">{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </PageShell>
  );
}

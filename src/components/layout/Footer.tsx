import Link from "next/link";
import { capabilities } from "@/content/capabilities";
import { nav, site } from "@/content/site";
import { Fact } from "@/components/ui/primitives";
import { BrandMark } from "@/components/ui/Wordmark";
import { FooterLogo } from "@/components/layout/FooterLogo";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { WhatsAppLink } from "@/components/ui/ProtectedPhone";
import { capabilityHref } from "@/lib/routes";

export function Footer() {
  return (
    <footer data-theme="dark" className="relative isolate overflow-hidden bg-canvas text-fg">
      <div className="gutter">
        <div className="grid gap-12 border-t border-rule pt-16 pb-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="label mb-5 text-subtle">Headquarters</p>
            <p className="text-h3">
              {site.location.city}, {site.location.state}
              <br />
              <span className="serif-accent text-mute">{site.location.region}</span>
            </p>
            <p className="mt-6 flex items-center gap-2.5 text-sm text-mute">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {site.gem.long}
            </p>
          </div>

          {/* Hidden on phones: the bottom tab bar already reaches every service area. */}
          <nav aria-label="Services" className="hidden md:col-span-3 md:col-start-6 md:block">
            <p className="label mb-5 text-subtle">Services</p>
            <ul className="space-y-2">
              {capabilities.map((c) => (
                <li key={c.id}>
                  <Link href={capabilityHref(c.id)} className="link-draw text-mute hover:text-fg">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="md:col-span-2">
            <p className="label mb-5 text-subtle">Company</p>
            <ul className="space-y-2">
              {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-draw text-mute hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="label mb-5 text-subtle">Direct</p>
            <ul className="space-y-2 text-mute">
              <li>
                <Fact value={site.contact.email} href={site.contact.emailHref} />
              </li>
              <li>
                <WhatsAppLink>WhatsApp</WhatsAppLink>
              </li>
              <li>
                {/* Days and times on their own lines, so "IST" never wraps alone in the narrow column */}
                {site.contact.hours.split(" · ").map((part) => (
                  <span key={part} className="block whitespace-nowrap">
                    {part}
                  </span>
                ))}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Oversized logotype: rises into place, then the brackets lock onto the point */}
      <FooterLogo />

      <div className="gutter">
        <div className="flex flex-col gap-3 border-t border-rule py-6 text-subtle sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="label flex items-center gap-2">
              <BrandMark small className="size-4" />© {site.name}. All rights reserved.
            </p>
            {/* Indented to line up with the copyright text, past the mark */}
            <p className="label pl-6">{site.credit}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link href="/privacy" className="label link-draw hover:text-fg">
              Privacy Policy
            </Link>
            <p className="label">{site.tagline}</p>
            <MotionToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}

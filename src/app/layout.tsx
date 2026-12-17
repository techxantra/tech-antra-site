import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { SpotlightTracker } from "@/components/ui/SpotlightTracker";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { motionInitScript } from "@/lib/motion-init";
import { site } from "@/content/site";
import { capabilities } from "@/content/capabilities";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, orgId, websiteId } from "@/lib/seo";
import "./globals.css";

/* Inter Tight carries everything, from oversized headlines to labels.
   Instrument Serif (italic) is the accent: one word per headline. */
const tight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-tight",
  display: "swap",
});
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seoTitle,
    template: `%s · ${site.name}`,
  },
  description: site.seoDescription,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: [
    "Techxantra",
    "IT company in Guwahati",
    "IT solutions Assam",
    "software development company Guwahati",
    "website development Guwahati",
    "AI solutions Northeast India",
    "digital marketing Guwahati",
    "WhatsApp Business API Assam",
    "IT hardware procurement Guwahati",
    "GeM registered IT vendor Assam",
    "networking and structured cabling",
    "office IT setup",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: site.seoTitle,
    description: site.seoDescription,
  },
  twitter: { card: "summary_large_image", title: site.seoTitle, description: site.seoDescription },
  other: { designer: site.name },
};

export const viewport: Viewport = {
  themeColor: "#f5f5f2",
  viewportFit: "cover",
  colorScheme: "light",
};

/* Who we are, for search engines: the organisation and its website, linked by id
   so page-level data (services, breadcrumbs) can point back to them. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: absoluteUrl("/app-icon/512"), width: 512, height: 512 },
      image: absoluteUrl("/opengraph-image"),
      slogan: site.tagline,
      description: site.description,
      email: site.contact.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressRegion: site.location.state,
        addressCountry: "IN",
      },
      location: {
        "@type": "Place",
        address: { "@type": "PostalAddress", addressLocality: site.location.city, addressRegion: site.location.state, addressCountry: "IN" },
        geo: { "@type": "GeoCoordinates", latitude: site.location.lat, longitude: site.location.lng },
      },
      areaServed: [
        ...[...site.serviceArea.northeast, ...site.serviceArea.beyond].map((name) => ({ "@type": "Place", name })),
        { "@type": "Country", name: "India" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.contact.email,
        areaServed: "IN",
        url: absoluteUrl("/contact"),
      },
      knowsAbout: capabilities.map((c) => c.title),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      url: site.url,
      description: site.seoDescription,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
      creator: { "@id": orgId },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${tight.variable} ${instrument.variable} antialiased`}
    >
      <head>
        {/* Marks JS as available before first paint, so reveal states never flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" + motionInitScript }} />
        <JsonLd data={jsonLd} />
      </head>
      <body>
        <a
          href="#main"
          className="label fixed top-3 left-3 z-[60] -translate-y-24 bg-fg px-4 py-3 text-canvas focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {/* Room under the footer for the phone tab bar, in the footer's colour */}
        <div data-theme="dark" aria-hidden="true" className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-canvas lg:hidden" />
        <MobileTabBar />
        <SpotlightTracker />
        <SmoothScroll />
      </body>
    </html>
  );
}

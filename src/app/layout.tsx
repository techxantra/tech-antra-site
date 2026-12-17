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
    default: `${site.name} · ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Techxantra",
    "IT company Guwahati",
    "software development Assam",
    "AI solutions Northeast India",
    "hardware procurement Guwahati",
    "networking and structured cabling",
    "office IT setup",
    "hospitality technology",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f5f5f2",
  viewportFit: "cover",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  slogan: site.tagline,
  url: site.url,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.state,
    addressCountry: "IN",
  },
  areaServed: "IN",
  knowsAbout: capabilities.map((c) => c.title),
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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

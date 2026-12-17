/**
 * SITE CONFIGURATION — the single source of truth for company facts.
 * Only confirmed details live here. Legal name, GSTIN, founding year, team size,
 * certifications and named projects are deliberately not published.
 */

export const site = {
  name: "Techxantra",

  tagline: "Tech Solutions & More.",
  /** How the company describes itself: an integrated firm, not a software shop or a hardware supplier. */
  positioning: "Integrated technology solutions & engineering",
  description:
    "Techxantra is an integrated technology solutions and engineering firm headquartered in Guwahati, Assam. We bring software, artificial intelligence, design, hardware, networks and complete workplace technology together for organisations across Northeast India and India.",

  /** Production URL, used for metadata, sitemap and social cards. The bare domain redirects here. */
  url: "https://www.techxantra.com",

  /** Search-result title for the home page: what people type, then where. About 60 characters at most. */
  seoTitle: "Techxantra · IT, Software & AI Solutions in Guwahati, Assam",
  /** Search-result and share description for the home page: about 155 characters, so Google shows it whole. */
  seoDescription:
    "Techxantra, Guwahati: software, AI, digital marketing, design, IT hardware, networking and office setup for businesses and government across Northeast India.",

  /** Credit shown in the footer and carried in the page metadata. */
  credit: "Designed & developed by Techxantra",

  location: {
    city: "Guwahati",
    state: "Assam",
    region: "Northeast India",
    country: "India",
    lat: 26.1445,
    lng: 91.7362,
  },

  /** Where we work on site. Shown on About. */
  serviceArea: {
    northeast: ["Assam", "Arunachal Pradesh", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Sikkim", "Tripura"],
    beyond: ["Bihar", "Odisha", "Gujarat", "Mumbai", "Bengaluru"],
  },

  /**
   * The phone / WhatsApp number is not stored here: it lives scrambled in
   * src/components/ui/ProtectedPhone.tsx, so it never appears in page source.
   */
  contact: {
    email: "techxantra@gmail.com",
    emailHref: "mailto:techxantra@gmail.com",
    hours: "Mon–Sat · 10 am – 7 pm IST",
  },

  /** Procurement registrations, shown wherever government buyers look. */
  gem: {
    short: "GeM registered",
    long: "Registered on GeM (Government e-Marketplace)",
    detail:
      "Government departments, PSUs and autonomous bodies can procure our hardware, software and services directly through GeM.",
  },
} as const;

export const nav = [
  { href: "/what-we-do", label: "What we do" },
  { href: "/solutions", label: "Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
] as const;

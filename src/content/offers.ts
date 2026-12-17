import type { CapabilityId } from "./capabilities";
import type { EnquiryType } from "./enquiry";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ORDERABLE SERVICES — the things a visitor can ask a quote for directly.
 *
 *  Each offer links to the contact form with its enquiry type selected and
 *  the matching options already ticked (`prefill`), and the request arrives
 *  tagged with the offer's name. Edit freely: `prefill` keys must match the
 *  field names in enquiry.ts, values must match that field's option values.
 *  `quoted` describes how the work is priced; adjust to match how you sell.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type OfferCategoryId = "devices" | "networks" | "software" | "growth" | "design";

export const offerCategories: { id: OfferCategoryId; label: string }[] = [
  { id: "devices", label: "Devices & hardware" },
  { id: "networks", label: "Networks & offices" },
  { id: "software", label: "Software & AI" },
  { id: "growth", label: "Marketing & WhatsApp" },
  { id: "design", label: "Design & websites" },
];

export interface Offer {
  id: string;
  category: OfferCategoryId;
  title: string;
  summary: string;
  includes: string[];
  bestFor: string;
  quoted: string;
  enquiry: EnquiryType;
  prefill?: Record<string, string[]>;
  /** Capability chapter on What we do with the full detail. */
  capability: CapabilityId;
}

export const offers: Offer[] = [
  // Devices & hardware
  {
    id: "laptops-desktops",
    category: "devices",
    title: "Laptops & desktops for a team",
    summary: "Business machines specified for each role, configured and delivered ready to use.",
    includes: [
      "Specification & bill of materials",
      "Imaging, software & user setup",
      "Supply with warranty documentation",
      "Asset register for every device",
    ],
    bestFor: "New hires, refresh cycles, bulk orders",
    quoted: "Per unit, by configuration",
    enquiry: "hardware",
    prefill: { items: ["laptops", "desktops"] },
    capability: "hardware",
  },
  {
    id: "servers-backup",
    category: "devices",
    title: "Servers, storage & backup",
    summary: "A file or application server with automatic, tested backup, sized for how you work.",
    includes: ["Capacity sizing", "Rack, power & UPS", "Backup configured and restore-tested", "Maintenance plan"],
    bestFor: "Offices outgrowing shared drives and USB backups",
    quoted: "Fixed scope, after a short survey",
    enquiry: "hardware",
    prefill: { items: ["servers", "ups"] },
    capability: "hardware",
  },
  {
    id: "printers-peripherals",
    category: "devices",
    title: "Printers, scanners & peripherals",
    summary: "Network printing and scanning, plus the accessories every desk needs.",
    includes: ["Printer & scanner supply", "Network setup for every user", "Accessories & peripherals", "Supplies on request"],
    bestFor: "Offices, front desks, schools",
    quoted: "Per unit",
    enquiry: "hardware",
    prefill: { items: ["printers", "accessories"] },
    capability: "workplace",
  },

  // Networks & offices
  {
    id: "office-network",
    category: "networks",
    title: "Office network, Wi-Fi & cabling",
    summary: "Structured cabling, switching and Wi-Fi that covers every room, documented and labelled.",
    includes: ["Site survey & network design", "Structured cabling & racks", "Wi-Fi tuned for each zone", "Firewall & test results"],
    bestFor: "New offices, campuses, unreliable Wi-Fi",
    quoted: "Fixed scope, after a site survey",
    enquiry: "enterprise-it",
    prefill: { scope: ["network", "cabling", "security"] },
    capability: "hardware",
  },
  {
    id: "new-office",
    category: "networks",
    title: "A complete new office setup",
    summary: "One plan for cabling, devices, printing and meeting rooms, so the office works on move-in day.",
    includes: ["Technology plan on your floor plan", "Consolidated bill of materials", "Installation schedule", "Handover & training"],
    bestFor: "New offices, relocations, new branches",
    quoted: "Fixed scope, from your floor plan",
    enquiry: "office-setup",
    prefill: { scope: ["cabling", "wifi", "computers", "printing", "vc"] },
    capability: "workplace",
  },
  {
    id: "meeting-rooms",
    category: "networks",
    title: "Meeting rooms & video conferencing",
    summary: "Rooms that connect in one click: cameras, audio, displays and booking, commissioned and tested.",
    includes: ["Room survey", "Camera, audio & display", "Configured for your call platform", "Staff walkthrough"],
    bestFor: "Boardrooms, training rooms, smart classrooms",
    quoted: "Per room",
    enquiry: "office-setup",
    prefill: { scope: ["vc"] },
    capability: "workplace",
  },
  {
    id: "cctv-access",
    category: "networks",
    title: "CCTV, access control & attendance",
    summary: "Cameras that cover what matters, doors that know who may enter, and attendance that feeds payroll.",
    includes: [
      "Coverage plan for every camera",
      "IP cameras, recorder & remote viewing",
      "Biometric or card access on doors",
      "Attendance linked to HR software",
    ],
    bestFor: "Offices, campuses, shops, government buildings",
    quoted: "Fixed scope, after a site survey",
    enquiry: "enterprise-it",
    prefill: { scope: ["security"] },
    capability: "hardware",
  },
  {
    id: "smart-classrooms",
    category: "networks",
    title: "Smart classrooms & computer labs",
    summary: "Interactive panels, room audio and networked lab computers, installed and handed over to teachers.",
    includes: [
      "Interactive flat panels or projectors",
      "Room audio & document cameras",
      "Computer lab with managed PCs",
      "Teacher training",
    ],
    bestFor: "Schools, colleges, training institutes",
    quoted: "Per classroom or per lab",
    enquiry: "office-setup",
    prefill: { scope: ["computers", "cabling"] },
    capability: "workplace",
  },
  {
    id: "it-maintenance",
    category: "networks",
    title: "IT maintenance contract (AMC)",
    summary: "Ongoing care for your network, servers and devices, with a record of everything done.",
    includes: ["Preventive maintenance visits", "Issue response", "Updated asset register", "Periodic health report"],
    bestFor: "Organisations without an in-house IT team",
    quoted: "Annual contract",
    enquiry: "enterprise-it",
    prefill: { scope: ["managed"] },
    capability: "hardware",
  },

  // Software & AI
  {
    id: "web-mobile-app",
    category: "software",
    title: "A web or mobile app",
    summary: "An app for customers, staff or field teams, designed, built and handed over with the source code.",
    includes: ["Requirements & architecture", "Web, Android & iOS builds", "Source code in your repository", "Training & support plan"],
    bestFor: "New products, field teams, customer portals",
    quoted: "Fixed scope, after a discovery call",
    enquiry: "project",
    prefill: { projectKind: ["web-app", "mobile-app"] },
    capability: "software",
  },
  {
    id: "erp-custom-software",
    category: "software",
    title: "Custom software or ERP",
    summary: "Billing, inventory, HR, admissions or hospital management, shaped around how you work.",
    includes: ["Process mapping", "Modular build, released in stages", "Data migration from spreadsheets", "Annual maintenance option"],
    bestFor: "Teams running on spreadsheets and disconnected tools",
    quoted: "Fixed scope per module",
    enquiry: "ai-software",
    prefill: { area: ["custom-software", "integration"] },
    capability: "software",
  },
  {
    id: "ai-assistant",
    category: "software",
    title: "An AI assistant or chatbot",
    summary: "Answers questions from your own documents and data, for staff, customers or citizens.",
    includes: ["Opportunity assessment", "Working prototype on your data", "Production integration", "Monitoring & guidelines"],
    bestFor: "Support desks, HR policies, citizen services",
    quoted: "Prototype first, then fixed scope",
    enquiry: "ai-software",
    prefill: { area: ["assistant"] },
    capability: "ai",
  },
  {
    id: "document-automation",
    category: "software",
    title: "Document AI & automation",
    summary: "Invoices, forms and records read automatically, with routine approvals routed for human review.",
    includes: ["Process & document review", "Extraction & classification", "Integration with your software", "Accuracy measurement"],
    bestFor: "Finance, admissions, records-heavy offices",
    quoted: "Prototype first, then fixed scope",
    enquiry: "ai-software",
    prefill: { area: ["documents", "automation"] },
    capability: "ai",
  },
  {
    id: "dashboards",
    category: "software",
    title: "Dashboards & analytics",
    summary: "Sales, stock, programmes or forecasts in one place, updated automatically.",
    includes: ["Data readiness report", "Data consolidation", "Dashboards for each role", "Forecasting where useful"],
    bestFor: "Management teams, MIS, programme monitoring",
    quoted: "Fixed scope",
    enquiry: "ai-software",
    prefill: { area: ["analytics"] },
    capability: "ai",
  },

  // Marketing & WhatsApp
  {
    id: "social-seo",
    category: "growth",
    title: "Social media & SEO management",
    summary: "A monthly plan for content, search and ads, measured by enquiries, not likes.",
    includes: ["Growth plan & content calendar", "Creative assets", "Campaigns with conversion tracking", "Monthly performance report"],
    bestFor: "Hotels, restaurants, clinics, retailers, startups",
    quoted: "Monthly plan",
    enquiry: "growth",
    prefill: { services: ["social", "seo", "content"] },
    capability: "marketing",
  },
  {
    id: "whatsapp-business",
    category: "growth",
    title: "WhatsApp Business API & chatbot",
    summary: "Bookings, FAQs, reminders and order updates on WhatsApp, connected to your software.",
    includes: ["Platform setup & approved templates", "Chatbot conversation flows", "CRM / software integration", "Team inbox & training"],
    bestFor: "Schools, clinics, hotels, retail, service businesses",
    quoted: "Setup fee plus monthly plan",
    enquiry: "growth",
    prefill: { services: ["whatsapp-api", "whatsapp-bot", "notifications"] },
    capability: "whatsapp",
  },

  // Design & websites
  {
    id: "website",
    category: "design",
    title: "A website",
    summary: "A fast, accessible website that explains what you do and turns visitors into enquiries.",
    includes: ["Content & structure", "Design & development", "Accessibility (WCAG 2.2) built in", "Hosting & handover"],
    bestFor: "Businesses, institutions, government departments",
    quoted: "Fixed scope",
    enquiry: "project",
    prefill: { projectKind: ["website"] },
    capability: "design",
  },
  {
    id: "brand-ux",
    category: "design",
    title: "Brand identity or UI/UX design",
    summary: "A brand for a new venture, or an interface people find easy. Researched, designed and documented.",
    includes: ["Research & journey maps", "Identity or interface design", "Prototypes", "Guidelines or component library"],
    bestFor: "New ventures, product teams, rebrands",
    quoted: "Fixed scope",
    enquiry: "project",
    prefill: { projectKind: ["brand", "ux"] },
    capability: "design",
  },
];

export const offerById = (id: string | null | undefined) => offers.find((o) => o.id === id);

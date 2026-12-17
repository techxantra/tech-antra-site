import type { EnquiryType } from "./enquiry";

/** The seven delivery domains: what Techxantra provides. */
export type CapabilityId =
  | "software"
  | "ai"
  | "marketing"
  | "whatsapp"
  | "design"
  | "hardware"
  | "workplace";

export interface Capability {
  id: CapabilityId;
  /** Display number, 01–07. */
  number: string;
  title: string;
  /** Short name used in tags and legends. */
  short: string;
  /** Short list shown in the "What we deliver" index. */
  highlights: string[];
  kicker: string;
  summary: string;
  intro: string;
  services: { name: string; detail: string }[];
  /** Ready-to-adapt systems, grouped — the catalogue clients scan for "do you build X?". */
  catalogue?: { group: string; items: string[] }[];
  deliverables: string[];
  value: { title: string; detail: string }[];
  /** Plain-language requests, written the way clients ask. */
  requests: string[];
  enquiry: EnquiryType;
}

export const capabilities: Capability[] = [
  {
    id: "software",
    number: "01",
    title: "Software & Digital Systems",
    short: "Software",
    highlights: ["Custom software", "Web & mobile apps", "Enterprise platforms", "Portals", "Business automation"],
    kicker: "Systems that run the organisation.",
    summary: "Custom software, web applications, enterprise platforms, portals and business automation.",
    intro:
      "We design and build the software organisations depend on every day: internal platforms, customer-facing applications, and the integrations that make separate systems behave like one. Every engagement starts with how your organisation actually works and ends with software your own team can own.",
    services: [
      {
        name: "Custom software development",
        detail: "Purpose-built applications for workflows that off-the-shelf products don't fit.",
      },
      {
        name: "Enterprise applications",
        detail:
          "ERP modules, HR, inventory, procurement and approval systems designed around your processes.",
      },
      {
        name: "Web & mobile applications",
        detail:
          "Web apps and Android / iOS apps for customers, staff and field teams, sharing one codebase where it makes sense.",
      },
      {
        name: "Digital transformation",
        detail: "Moving paper, spreadsheets and legacy tools onto secure, connected digital workflows.",
      },
      {
        name: "Enterprise platforms & automation",
        detail: "Portals, dashboards and workflow engines that remove repetitive manual work.",
      },
      {
        name: "IT consulting & system integration",
        detail: "Architecture reviews, technology selection and connecting existing systems through APIs.",
      },
      {
        name: "Accessibility & compliance",
        detail:
          "WCAG 2.2 and GIGW audits, screen-reader and keyboard testing, and remediation, so websites and apps work for everyone and meet RPwD Act obligations.",
      },
      {
        name: "Quality assurance & testing",
        detail: "Functional, performance and security testing, automated where it pays off, before anything reaches users.",
      },
      {
        name: "Cloud, hosting & maintenance",
        detail: "Hosting, backups, monitoring, updates and annual maintenance contracts that keep software healthy after launch.",
      },
    ],
    catalogue: [
      {
        group: "Education",
        items: [
          "School management system: admissions, attendance, fees, exams, report cards, parent app",
          "College & university ERP",
          "Learning management system (LMS) & online classes",
          "Online examination & results portal",
          "Library, hostel & transport management",
        ],
      },
      {
        group: "People & operations",
        items: [
          "HR management & payroll",
          "Attendance & leave, with biometric or face-recognition devices",
          "Recruitment & employee onboarding",
          "Field-staff & sales-team tracking",
          "Asset, maintenance & visitor management",
        ],
      },
      {
        group: "Commerce & finance",
        items: [
          "Billing, POS & GST invoicing",
          "Inventory & warehouse management",
          "CRM & lead management",
          "Tally / accounting integration",
          "E-commerce, online ordering & UPI / payment-gateway integration",
        ],
      },
      {
        group: "Healthcare & hospitality",
        items: [
          "Hospital & clinic management: OPD, IPD, pharmacy, lab",
          "Appointment & booking systems",
          "Hotel property management (PMS) & channel integration",
          "Guest experience platforms: QR menus, ordering, feedback",
          "Restaurant ordering, KOT & table management",
        ],
      },
      {
        group: "Government & public sector",
        items: [
          "e-Office, file tracking & approval workflows",
          "Citizen service & application portals",
          "Grievance redressal systems",
          "Scheme, beneficiary & MIS dashboards",
          "GIGW-compliant, accessible government websites",
        ],
      },
      {
        group: "Platform services",
        items: [
          "Accessibility audits & remediation",
          "SMS, WhatsApp & email notification integrations",
          "Security audits & hardening",
          "Data migration from spreadsheets & legacy systems",
          "Annual maintenance & support (AMC)",
        ],
      },
    ],
    deliverables: [
      "Requirements & architecture document",
      "Source code in your own repository",
      "Web, Android & iOS builds",
      "API documentation",
      "Cloud or on-premise deployment",
      "Training, handover & support plan",
    ],
    value: [
      {
        title: "Fewer disconnected tools",
        detail: "One source of truth instead of data re-typed across spreadsheets and systems.",
      },
      {
        title: "Software you own",
        detail: "Documented code and infrastructure, with no lock-in to us or to any single vendor.",
      },
      {
        title: "Built to grow",
        detail: "Architecture sized for the next five years of users, branches and data.",
      },
    ],
    requests: [
      "An ERP that works across all our branches",
      "A mobile app for our field staff",
      "Connect our billing system to inventory",
      "Replace our spreadsheets with a proper system",
    ],
    enquiry: "ai-software",
  },
  {
    id: "ai",
    number: "02",
    title: "AI & Intelligent Automation",
    short: "AI",
    highlights: ["AI integrations", "Intelligent chatbots", "Conversational AI", "Workflow automation"],
    kicker: "Intelligence, applied to real work.",
    summary: "AI integrations, intelligent chatbots, conversational AI and workflow automation.",
    intro:
      "We treat AI as engineering, not spectacle. We find the processes where intelligence makes a real difference, such as reading documents, answering questions, forecasting demand and routing work, and integrate it securely with the systems and data you already have, with people in control of what matters.",
    services: [
      {
        name: "AI-powered business solutions",
        detail:
          "Applications where AI does real work: document processing, classification, summarisation and recommendations.",
      },
      {
        name: "Intelligent automation",
        detail: "Workflows that read, decide and act, with a person approving wherever it matters.",
      },
      {
        name: "AI integration",
        detail: "Adding language models and AI services to your existing software, securely and within policy.",
      },
      {
        name: "Custom AI applications",
        detail: "Assistants and agents grounded in your own documents, databases and knowledge.",
      },
      {
        name: "Data intelligence & analytics",
        detail: "Data pipelines, dashboards and forecasting that turn operational data into decisions.",
      },
      {
        name: "AI consulting",
        detail: "Opportunity mapping, feasibility, data readiness, governance and responsible-use guidelines.",
      },
      {
        name: "AI chatbots & knowledge assistants",
        detail:
          "AI-powered chatbots, knowledge assistants and automated support agents for websites, apps and internal teams, answering from your own documents in English, Hindi or Assamese.",
      },
      {
        name: "Computer vision",
        detail: "Camera-based attendance, footfall counting, safety monitoring and number-plate or document recognition.",
      },
      {
        name: "OCR & document digitisation",
        detail: "Scanning and reading paper archives, forms and registers into searchable, structured records.",
      },
    ],
    deliverables: [
      "AI opportunity assessment",
      "Data readiness report",
      "Working prototype on your own data",
      "Production integration",
      "Evaluation & monitoring setup",
      "Usage & governance guidelines",
    ],
    value: [
      {
        title: "Hours returned to people",
        detail: "Repetitive reading, sorting and data entry handled by systems, reviewed by staff.",
      },
      {
        title: "Decisions grounded in data",
        detail: "Live dashboards and forecasts instead of month-end guesswork.",
      },
      {
        title: "Adoption with control",
        detail: "Security, privacy and human review designed in from the first prototype.",
      },
    ],
    requests: [
      "An assistant that answers from our policy documents",
      "Extract data from invoices automatically",
      "A sales and demand forecasting dashboard",
      "Is AI actually useful for our organisation?",
    ],
    enquiry: "ai-software",
  },
  {
    id: "marketing",
    number: "03",
    title: "Digital Marketing & Growth",
    short: "Marketing",
    highlights: ["Social media", "SEO", "Performance marketing", "Digital advertising", "Content"],
    kicker: "Growth, engineered like a system.",
    summary: "Digital campaigns, social media management, SEO, online presence and performance marketing.",
    intro:
      "Marketing is not posting for the sake of posting. We plan growth the way we plan systems: a clear audience, the right channels, measurable campaigns and a website that converts, then report on what each rupee returned and improve from there.",
    services: [
      { name: "Social media strategy & management", detail: "Channel strategy, content calendars, publishing, community management and monthly reporting." },
      { name: "Search engine optimisation (SEO)", detail: "Technical SEO, local search and Google Business Profile, content and keyword strategy." },
      { name: "Performance marketing", detail: "Lead and sales campaigns with tracked conversions, budgets and cost per result." },
      { name: "Digital advertising", detail: "Google, Meta, YouTube and LinkedIn ads planned, built, run and optimised." },
      { name: "Content & creative production", detail: "Posts, reels, video, photography direction, copywriting and campaign creatives." },
      { name: "Websites & landing pages", detail: "Fast, measurable campaign pages and websites built to convert visitors into enquiries." },
      { name: "Online reputation & reviews", detail: "Review generation and response workflows across Google, travel and food platforms." },
      { name: "Analytics & reporting", detail: "Tracking, dashboards and plain-language monthly reports on what is working." },
    ],
    deliverables: [
      "Growth plan & channel strategy",
      "Content calendar & creative assets",
      "Campaign setup with conversion tracking",
      "SEO audit & action plan",
      "Landing pages",
      "Monthly performance report",
    ],
    value: [
      { title: "Measured, not guessed", detail: "Every campaign tracked to enquiries, bookings or sales." },
      { title: "One partner for build and growth", detail: "The team that builds your website also grows its traffic." },
      { title: "Local and national reach", detail: "Campaigns tuned for Northeast audiences and markets across India." },
    ],
    requests: [
      "More enquiries from Google for our business",
      "Manage our social media every month",
      "Run ads for our new restaurant opening",
      "Improve our hotel's online reviews",
    ],
    enquiry: "growth",
  },
  {
    id: "whatsapp",
    number: "04",
    title: "WhatsApp Business & Communication",
    short: "WhatsApp",
    highlights: ["WhatsApp Business API", "Automated messaging", "Customer engagement", "Notifications", "Lead management"],
    kicker: "Where your customers already are.",
    summary:
      "WhatsApp Business API, automated messaging, customer engagement, notifications and lead management.",
    intro:
      "Your customers, students, patients and guests already live on WhatsApp. We set up the official WhatsApp Business Platform, connect it to your software, and automate the conversations that repeat every day, so enquiries are captured, answered and followed up without anyone copying numbers into a spreadsheet.",
    services: [
      { name: "WhatsApp Business API setup", detail: "Official WhatsApp Business Platform onboarding, verification, templates and number setup." },
      { name: "WhatsApp chatbots", detail: "Automated customer conversations for FAQs, bookings, orders and support, with hand-over to staff." },
      { name: "Lead capture & management", detail: "Click-to-WhatsApp ads, lead qualification and routing into your CRM or sales team." },
      { name: "Business notifications", detail: "Order, booking, payment, fee, appointment and delivery updates sent automatically." },
      { name: "Broadcasts & customer engagement", detail: "Opt-in campaigns, offers and re-engagement messages within WhatsApp policy." },
      { name: "Shared team inbox", detail: "Multiple staff answering one number, with assignment, notes and response tracking." },
      { name: "System integrations", detail: "WhatsApp connected to your website, billing, PMS, school or hospital software." },
      { name: "SMS, email & voice", detail: "Fallback and multichannel communication for messages that must arrive." },
    ],
    deliverables: [
      "WhatsApp Business Platform setup",
      "Approved message templates",
      "Chatbot conversation flows",
      "CRM / software integration",
      "Team inbox & staff training",
      "Delivery and response reports",
    ],
    value: [
      { title: "Faster replies", detail: "Instant answers at any hour; people step in only where they add value." },
      { title: "No lost leads", detail: "Every enquiry captured, tagged and followed up." },
      { title: "Fewer phone calls", detail: "Routine updates reach customers automatically." },
    ],
    requests: [
      "A WhatsApp bot for bookings and FAQs",
      "Send fee reminders to parents on WhatsApp",
      "Capture leads from our ads on WhatsApp",
      "Order updates for our customers",
    ],
    enquiry: "growth",
  },
  {
    id: "design",
    number: "05",
    title: "Digital Experience & Design",
    short: "Design",
    highlights: ["UI/UX design", "Branding", "Websites", "Digital interfaces", "Creative"],
    kicker: "Clarity people can feel.",
    summary: "UI/UX design, branding, websites, digital interfaces and creative solutions.",
    intro:
      "Good technology fails when people can't use it. Our designers work beside our engineers, so interfaces, brands and design systems are shaped by real constraints and shipped intact, not lost in a handover between agencies.",
    services: [
      {
        name: "UI/UX design",
        detail: "Research, user flows, wireframes, interactive prototypes and usability testing.",
      },
      {
        name: "Product design",
        detail: "Shaping digital products from first concept to a shippable, testable roadmap.",
      },
      {
        name: "Digital experience design",
        detail: "Consistent journeys across web, mobile, kiosks and physical touchpoints.",
      },
      {
        name: "Branding & creative",
        detail: "Identity, logo, brand guidelines, campaign and print collateral.",
      },
      {
        name: "Design systems",
        detail: "Tokens, components and documentation shared by designers and developers.",
      },
      {
        name: "Website design & development",
        detail: "Fast, accessible, search-friendly websites that your team can update.",
      },
      {
        name: "Accessibility-first design",
        detail: "Interfaces designed to WCAG 2.2 from the first wireframe: contrast, keyboard paths, readable type.",
      },
    ],
    deliverables: [
      "User research & journey maps",
      "Wireframes & interactive prototypes",
      "High-fidelity UI design files",
      "Brand identity & guidelines",
      "Component library / design system",
      "Production website",
    ],
    value: [
      {
        title: "Higher adoption",
        detail: "Software that staff and customers actually use is software that pays back.",
      },
      {
        title: "A recognisable brand",
        detail: "One visual language across screens, documents, signage and spaces.",
      },
      {
        title: "Less rework",
        detail: "Design systems make every new screen faster and more consistent to build.",
      },
    ],
    requests: [
      "Redesign our website",
      "A brand identity for our new venture",
      "Make our internal app easier to use",
      "A design system for our product team",
    ],
    enquiry: "project",
  },
  {
    id: "hardware",
    number: "06",
    title: "Hardware & IT Infrastructure",
    short: "Infrastructure",
    highlights: ["Computers & servers", "Peripherals", "Networking", "Wi-Fi", "Complete IT setup"],
    kicker: "The machines and the backbone.",
    summary: "Computers, servers, peripherals, networking, Wi-Fi and complete IT setup.",
    intro:
      "Hardware and networks are where many technology plans stall: wrong specifications, mixed brands, late deliveries, undocumented cabling and no one accountable for setup. We specify equipment against the work it has to do, then source, configure, cable, secure and maintain it, from a single workstation to a multi-site rollout.",
    services: [
      { name: "Computers & laptops", detail: "Business desktops, laptops and all-in-ones, specified role by role." },
      { name: "Workstations", detail: "High-performance machines for design, engineering, video and data work." },
      { name: "Servers & storage", detail: "Rack and tower servers, NAS / SAN storage, virtualisation and backup." },
      { name: "Printers & peripherals", detail: "Printers, multifunction devices, scanners, displays and accessories." },
      { name: "Network planning & deployment", detail: "Site surveys, topology design and LAN / WAN rollout." },
      { name: "Wi-Fi for offices, campuses & hotels", detail: "Managed Wi-Fi with guest portals, roaming and coverage planning." },
      { name: "Structured cabling", detail: "Copper and fibre, racks, patching, labelling and certification testing." },
      { name: "Network security", detail: "Firewalls, segmentation, VPN and access policies." },
      { name: "CCTV & surveillance", detail: "IP cameras, NVRs, remote viewing and retention planned around coverage." },
      { name: "Biometric & power backup", detail: "Attendance and access devices, online UPS and power conditioning." },
      { name: "Enterprise procurement", detail: "Bulk and institutional supply with specifications, warranties and asset tagging." },
      { name: "AMC & infrastructure management", detail: "Monitoring, preventive maintenance, repairs and upgrades." },
    ],
    deliverables: [
      "Requirement-based specification & bill of materials",
      "Site survey & network design",
      "Supply with warranty documentation",
      "Imaging, configuration & installation",
      "Labelled rack, cabling & test results",
      "Asset register & maintenance plan",
    ],
    value: [
      { title: "Right spec, right price", detail: "No over-buying, no under-powered machines: specified against real workloads." },
      { title: "Uptime by design", detail: "Redundancy, security and monitoring planned around what cannot go down." },
      { title: "One accountable supplier", detail: "One point of contact for supply, setup, warranty and support." },
    ],
    requests: [
      "50 laptops for a new team",
      "Wi-Fi that works across our whole campus",
      "Cabling and network for a new three-floor office",
      "A file server with automatic backup",
    ],
    enquiry: "hardware",
  },
  {
    id: "workplace",
    number: "07",
    title: "Office Solutions & Procurement",
    short: "Office",
    highlights: ["Office equipment", "Supplies & consumables", "Procurement", "Workplace setup"],
    kicker: "A working office, on day one.",
    summary: "Office equipment, supplies, consumables, procurement and workplace setup.",
    intro:
      "Opening, moving or upgrading an office usually means coordinating a dozen vendors. We take on the whole technology scope, from the floor plan to the last configured laptop, so your people walk into a workplace that simply works.",
    services: [
      {
        name: "Complete office IT setup",
        detail: "Network, devices, printing, meeting rooms and accounts in one plan.",
      },
      {
        name: "Office automation",
        detail: "Digitised workflows, shared resources, scheduling and automated routines.",
      },
      {
        name: "Video conferencing systems",
        detail: "Meeting rooms and boardrooms: cameras, audio, displays and room booking.",
      },
      {
        name: "Smart office solutions",
        detail: "Connected rooms, displays and controls integrated with your network.",
      },
      {
        name: "Office equipment",
        detail: "Photocopiers, projectors, shredders, laminators, safes and pantry appliances.",
      },
      {
        name: "Supplies & consumables",
        detail: "Toner, cartridges, paper, stationery and housekeeping supplies on recurring supply schedules.",
      },
      {
        name: "Procurement & GeM orders",
        detail: "Institutional procurement with quotations, documentation and delivery; government buyers can order through GeM.",
      },
      {
        name: "End-to-end workplace deployment",
        detail: "One project plan and one point of contact, from layout to handover.",
      },
      {
        name: "Smart classrooms & meeting rooms",
        detail: "Interactive flat panels, projectors, document cameras and room audio.",
      },
      {
        name: "Access control & attendance",
        detail: "Biometric doors, visitor management and attendance tied into HR software.",
      },
      {
        name: "Digital signage & intercom",
        detail: "Display networks, queue and notice screens, EPABX and IP intercom.",
      },
    ],
    deliverables: [
      "Technology plan mapped to your floor plan",
      "Consolidated bill of materials",
      "Installation schedule",
      "Configured desks, rooms & devices",
      "Handover documentation & training",
      "Ongoing support",
    ],
    value: [
      {
        title: "One project, one plan",
        detail: "No gaps between the cabling vendor, the hardware supplier and the AV installer.",
      },
      {
        title: "Faster move-in",
        detail: "Work sequenced with your interiors schedule, so day one is a working day.",
      },
      {
        title: "Rooms people use",
        detail: "Meeting spaces that connect in one click, not fifteen minutes of cables.",
      },
    ],
    requests: [
      "Set up IT for our new 40-seat office",
      "Video conferencing for our boardroom",
      "Move our office without downtime",
      "Equip a new branch, end to end",
    ],
    enquiry: "office-setup",
  },
];

export const capabilityById = (id: CapabilityId) => capabilities.find((c) => c.id === id)!;

/* ── The Stack ──────────────────────────────────────────────────────────────
   The signature drawing shows six layers of technology, bottom (physical) to
   top (experience). Each layer belongs to a delivery domain; networking and
   machines are both part of Hardware & IT Infrastructure.                  */

export type LayerId = "workplace" | "hardware" | "network" | "software" | "ai" | "design";

export interface StackLayer {
  id: LayerId;
  /** The domain this layer links to. */
  domain: CapabilityId;
  /** 0 = ground floor … 5 = top. */
  layer: number;
  layerName: string;
  short: string;
  number: string;
  title: string;
}

const layer = (id: LayerId, domain: CapabilityId, n: number, layerName: string, short: string): StackLayer => {
  const d = capabilityById(domain);
  return { id, domain, layer: n, layerName, short, number: d.number, title: d.title };
};

/** Bottom → top, as drawn in The Stack. */
export const stackOrder: StackLayer[] = [
  layer("workplace", "workplace", 0, "Space", "Office"),
  layer("hardware", "hardware", 1, "Machines", "Hardware"),
  layer("network", "hardware", 2, "Connectivity", "Network"),
  layer("software", "software", 3, "Logic", "Software"),
  layer("ai", "ai", 4, "Intelligence", "AI"),
  layer("design", "design", 5, "Experience", "Design"),
];

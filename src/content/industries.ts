export interface Industry {
  id: string;
  number: string;
  name: string;
  short: string;
  context: string;
  needs: string[];
  deliver: string[];
  /** Related solution ids. */
  solutions: string[];
  /** Orderable services this sector asks for most (ids from offers.ts). */
  offers: string[];
  /** Seed for the sector's generative topography. */
  seed: number;
  /** A highlighted procurement or compliance note for this sector. */
  note?: { title: string; detail: string };
}

export const industries: Industry[] = [
  {
    id: "government",
    seed: 3,
    number: "01",
    name: "Government & Public Sector",
    short: "Government",
    context:
      "Public institutions must deliver services faster and more transparently, often with legacy systems and strict documentation requirements.",
    needs: [
      "Citizen-service portals and workflow digitisation",
      "Secure office networks and server infrastructure",
      "Bulk hardware with complete documentation",
      "Dashboards for monitoring programmes",
    ],
    deliver: [
      "GIGW- and WCAG-compliant portals, e-Office and approval workflows",
      "Infrastructure designed for audit and security",
      "Procurement, installation and asset registers",
      "Staff training and long-term support",
    ],
    solutions: ["public-sector", "enterprise-infrastructure"],
    offers: ["website", "erp-custom-software", "office-network", "laptops-desktops", "cctv-access"],
    note: {
      title: "Registered on GeM",
      detail:
        "Techxantra is registered on GeM (Government e-Marketplace), so departments, PSUs and autonomous bodies can procure hardware, software and services directly through GeM.",
    },
  },
  {
    id: "education",
    seed: 17,
    number: "02",
    name: "Education",
    short: "Education",
    context:
      "Schools, colleges and universities need dependable connectivity, modern teaching spaces and software that reduces administrative load.",
    needs: [
      "Campus-wide Wi-Fi and networking",
      "Computer labs and smart classrooms",
      "Admissions, academic and fee management systems",
      "Websites and student portals",
    ],
    deliver: [
      "Phased campus technology roadmaps",
      "Lab and classroom deployment",
      "School & college management software: admissions, fees, attendance, exams",
      "Brand and web presence",
    ],
    solutions: ["education", "software-ecosystems"],
    offers: ["smart-classrooms", "office-network", "erp-custom-software", "whatsapp-business", "cctv-access"],
  },
  {
    id: "healthcare",
    seed: 29,
    number: "03",
    name: "Healthcare",
    short: "Healthcare",
    context:
      "Hospitals, clinics and diagnostic centres depend on systems that are always available and that keep sensitive information protected.",
    needs: [
      "Reliable, segmented networks across departments",
      "Workstations, servers and backup",
      "Patient-facing apps and appointment systems",
      "Data and reporting across locations",
    ],
    deliver: [
      "Network and server infrastructure designed for uptime",
      "Hardware specified for clinical and administrative use",
      "Custom software and integrations",
      "Dashboards and AI-assisted document processing",
    ],
    solutions: ["enterprise-infrastructure", "ai-operations"],
    offers: ["erp-custom-software", "servers-backup", "whatsapp-business", "laptops-desktops"],
  },
  {
    id: "enterprise",
    seed: 41,
    number: "04",
    name: "Enterprise & Corporate",
    short: "Enterprise",
    context:
      "Growing organisations need technology that scales across teams, offices and cities without multiplying vendors and complexity.",
    needs: [
      "ERP, internal platforms and integrations",
      "Multi-site networks and security",
      "Office setups, relocations and meeting rooms",
      "AI for operations, documents and analytics",
    ],
    deliver: [
      "Connected software ecosystems",
      "Enterprise infrastructure, end to end",
      "Workplace technology deployment",
      "AI integration with governance",
    ],
    solutions: ["software-ecosystems", "office-deployment", "ai-operations"],
    offers: ["office-network", "erp-custom-software", "dashboards", "it-maintenance"],
  },
  {
    id: "bfsi",
    seed: 53,
    number: "05",
    name: "Banking & Financial Services",
    short: "Banking & Finance",
    context:
      "Branches, back offices and digital channels all require security, reliability and careful handling of customer data.",
    needs: [
      "Secure branch networks and connectivity",
      "Hardware and peripherals for branch operations",
      "Process automation and document handling",
      "Customer-facing digital experiences",
    ],
    deliver: [
      "Segmented, monitored network infrastructure",
      "Standardised branch hardware rollouts",
      "Automation with human review and audit trails",
      "UI/UX design for digital channels",
    ],
    solutions: ["enterprise-infrastructure", "ai-operations"],
    offers: ["document-automation", "servers-backup", "office-network", "it-maintenance"],
  },
  {
    id: "retail",
    seed: 67,
    number: "06",
    name: "Retail & Commercial",
    short: "Retail",
    context:
      "Stores, showrooms and distributors need connected billing, inventory and customer channels that work across every location.",
    needs: [
      "Billing, inventory and distribution software",
      "Store networks, devices and printers",
      "E-commerce and brand websites",
      "Sales analytics and demand forecasting",
    ],
    deliver: [
      "Integrated retail software",
      "Store technology setup",
      "Brand, web and app design",
      "Data dashboards and forecasting",
    ],
    solutions: ["software-ecosystems", "office-deployment"],
    offers: ["erp-custom-software", "whatsapp-business", "social-seo", "website", "cctv-access"],
  },
  {
    id: "startups",
    seed: 79,
    number: "07",
    name: "Startups & Emerging Businesses",
    short: "Startups",
    context:
      "New ventures need to look credible, ship fast and set up operations without hiring a separate team for every discipline.",
    needs: [
      "Brand identity and website",
      "MVPs, web and mobile apps",
      "AI features built into the product",
      "First-office setup and devices",
    ],
    deliver: [
      "Brand and product design",
      "Product engineering from MVP to scale",
      "AI integration",
      "Lean, scalable office technology",
    ],
    solutions: ["software-ecosystems", "ai-operations", "office-deployment"],
    offers: ["web-mobile-app", "brand-ux", "laptops-desktops", "social-seo"],
  },
  {
    id: "hospitality",
    seed: 97,
    number: "08",
    name: "Hospitality & F&B",
    short: "Hospitality & F&B",
    context:
      "Hotels, resorts, restaurants, cafés and food businesses run on fast service and a good guest experience, backed by billing, inventory, Wi-Fi and bookings that never get in the way.",
    needs: [
      "Guest and staff Wi-Fi across rooms, lobbies and outdoor areas",
      "POS, billing, inventory and kitchen workflows for restaurants and cafés",
      "Booking, ordering and property-management integrations",
      "Websites, digital menus and brand experiences",
      "Demand forecasting, review insights and reporting across outlets",
    ],
    deliver: [
      "Property-wide networks with separate guest and staff access",
      "Billing, inventory and ordering software, with the hardware to run it",
      "Websites, booking flows and digital menus designed for guests",
      "AI-assisted forecasting, feedback analysis and multi-outlet dashboards",
      "Front-office, back-office and meeting-room technology setup",
    ],
    solutions: ["software-ecosystems", "office-deployment", "ai-operations"],
    offers: ["whatsapp-business", "social-seo", "office-network", "website"],
  },
];

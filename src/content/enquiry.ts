export type EnquiryType =
  | "project"
  | "enterprise-it"
  | "hardware"
  | "ai-software"
  | "office-setup"
  | "growth"
  | "general";

export interface EnquiryOption {
  value: string;
  label: string;
}

export interface EnquiryField {
  name: string;
  label: string;
  kind: "text" | "number" | "select" | "checkboxes" | "textarea";
  options?: EnquiryOption[];
  placeholder?: string;
  required?: boolean;
  /** HTML autocomplete token, for fields about the person (WCAG 1.3.5). */
  autoComplete?: string;
}

export interface EnquiryDefinition {
  type: EnquiryType;
  code: string;
  label: string;
  hint: string;
  fields: EnquiryField[];
}

const timeline: EnquiryOption[] = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-3m", label: "1–3 months" },
  { value: "3-6m", label: "3–6 months" },
  { value: "exploring", label: "Just exploring" },
];

export const enquiries: EnquiryDefinition[] = [
  {
    type: "project",
    code: "PRJ",
    label: "Project enquiry",
    hint: "A website, app, product, brand or design project.",
    fields: [
      {
        name: "projectKind",
        label: "What are you planning?",
        kind: "checkboxes",
        options: [
          { value: "website", label: "Website" },
          { value: "web-app", label: "Web application" },
          { value: "mobile-app", label: "Mobile app" },
          { value: "brand", label: "Brand identity" },
          { value: "ux", label: "UI/UX design" },
          { value: "other", label: "Something else" },
        ],
      },
      { name: "timeline", label: "Timeline", kind: "select", options: timeline },
      {
        name: "details",
        label: "Tell us about it",
        kind: "textarea",
        placeholder: "Goals, audience, existing systems, anything we should know.",
        required: true,
      },
    ],
  },
  {
    type: "enterprise-it",
    code: "ENT",
    label: "Enterprise IT requirement",
    hint: "Networks, servers, security, multi-site infrastructure.",
    fields: [
      {
        name: "scope",
        label: "Scope",
        kind: "checkboxes",
        options: [
          { value: "network", label: "Network & Wi-Fi" },
          { value: "cabling", label: "Structured cabling" },
          { value: "security", label: "Firewall & security" },
          { value: "servers", label: "Servers & storage" },
          { value: "multisite", label: "Multi-site connectivity" },
          { value: "managed", label: "Ongoing maintenance" },
        ],
      },
      { name: "sites", label: "Number of sites / locations", kind: "number", placeholder: "e.g. 3" },
      { name: "users", label: "Approximate users", kind: "number", placeholder: "e.g. 120" },
      { name: "details", label: "Current situation & requirement", kind: "textarea", required: true },
    ],
  },
  {
    type: "hardware",
    code: "HW",
    label: "Hardware procurement",
    hint: "Computers, workstations, servers, printers, peripherals.",
    fields: [
      {
        name: "items",
        label: "What do you need?",
        kind: "checkboxes",
        options: [
          { value: "laptops", label: "Laptops" },
          { value: "desktops", label: "Desktops" },
          { value: "workstations", label: "Workstations" },
          { value: "servers", label: "Servers & storage" },
          { value: "printers", label: "Printers & scanners" },
          { value: "network", label: "Networking equipment" },
          { value: "accessories", label: "Accessories & peripherals" },
          { value: "ups", label: "UPS & power" },
        ],
      },
      { name: "quantity", label: "Approximate quantity", kind: "text", placeholder: "e.g. 50 laptops, 2 printers" },
      { name: "deliveryCity", label: "Delivery city", kind: "text", placeholder: "e.g. Guwahati" },
      { name: "timeline", label: "Needed by", kind: "select", options: timeline },
      {
        name: "details",
        label: "Specifications or usage",
        kind: "textarea",
        placeholder: "Preferred brands, configurations, who will use them and for what.",
      },
    ],
  },
  {
    type: "ai-software",
    code: "AIS",
    label: "AI & software consultation",
    hint: "Custom software, ERP, automation, AI, data & analytics.",
    fields: [
      {
        name: "area",
        label: "Area of interest",
        kind: "checkboxes",
        options: [
          { value: "custom-software", label: "Custom software / ERP" },
          { value: "integration", label: "System integration" },
          { value: "automation", label: "Process automation" },
          { value: "assistant", label: "AI assistant" },
          { value: "documents", label: "Document AI" },
          { value: "analytics", label: "Data & analytics" },
        ],
      },
      {
        name: "data",
        label: "Where does your data live today?",
        kind: "select",
        options: [
          { value: "spreadsheets", label: "Mostly spreadsheets & paper" },
          { value: "software", label: "In existing software / ERP" },
          { value: "mixed", label: "A mix of systems" },
          { value: "unsure", label: "Not sure" },
        ],
      },
      { name: "details", label: "The problem you want to solve", kind: "textarea", required: true },
    ],
  },
  {
    type: "office-setup",
    code: "OFC",
    label: "Office setup",
    hint: "New office, relocation, meeting rooms, complete workplace IT.",
    fields: [
      { name: "seats", label: "Number of seats", kind: "number", placeholder: "e.g. 40" },
      { name: "area", label: "Approximate area (sq. ft.)", kind: "number", placeholder: "e.g. 3500" },
      { name: "city", label: "City", kind: "text", placeholder: "e.g. Guwahati" },
      {
        name: "scope",
        label: "Scope",
        kind: "checkboxes",
        options: [
          { value: "cabling", label: "Cabling & network" },
          { value: "wifi", label: "Wi-Fi" },
          { value: "computers", label: "Computers" },
          { value: "vc", label: "Video conferencing" },
          { value: "printing", label: "Printing" },
          { value: "smart", label: "Smart office & automation" },
          { value: "supplies", label: "Equipment & supplies" },
        ],
      },
      { name: "timeline", label: "Move-in date", kind: "select", options: timeline },
      { name: "details", label: "Anything else", kind: "textarea" },
    ],
  },
  {
    type: "growth",
    code: "GRW",
    label: "Marketing & WhatsApp",
    hint: "Social media, SEO, ads, WhatsApp Business API, chatbots.",
    fields: [
      {
        name: "services",
        label: "What do you need?",
        kind: "checkboxes",
        options: [
          { value: "social", label: "Social media management" },
          { value: "seo", label: "SEO & Google presence" },
          { value: "ads", label: "Performance ads" },
          { value: "content", label: "Content & creatives" },
          { value: "whatsapp-api", label: "WhatsApp Business API" },
          { value: "whatsapp-bot", label: "WhatsApp chatbot" },
          { value: "notifications", label: "Automated notifications" },
          { value: "website", label: "Website / landing pages" },
        ],
      },
      {
        name: "goal",
        label: "Main goal",
        kind: "select",
        options: [
          { value: "leads", label: "More enquiries / leads" },
          { value: "sales", label: "More bookings or sales" },
          { value: "brand", label: "Brand awareness" },
          { value: "support", label: "Faster customer communication" },
        ],
      },
      { name: "details", label: "Tell us about your business and audience", kind: "textarea", required: true },
    ],
  },
  {
    type: "general",
    code: "GEN",
    label: "General enquiry",
    hint: "Partnerships, careers, press, anything else.",
    fields: [{ name: "details", label: "Your message", kind: "textarea", required: true }],
  },
];

export const enquiryTypes = enquiries.map((e) => e.type);
export const isEnquiryType = (v: unknown): v is EnquiryType =>
  typeof v === "string" && (enquiryTypes as string[]).includes(v);

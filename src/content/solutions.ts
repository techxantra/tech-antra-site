import { stackOrder, type CapabilityId, type LayerId } from "./capabilities";
import type { EnquiryType } from "./enquiry";

export interface Solution {
  id: string;
  number: string;
  title: string;
  short: string;
  situation: string;
  approach: string;
  /** Stack layers the solution draws on (drives the blueprint fingerprint). */
  combines: LayerId[];
  /** Domains beyond the six stack layers, e.g. marketing or WhatsApp. */
  alsoDomains?: CapabilityId[];
  phases: { name: string; detail: string }[];
  outcomes: string[];
  /** Enquiry type preselected when someone asks to plan this solution. */
  enquiry: EnquiryType;
}

export const solutions: Solution[] = [
  {
    id: "office-deployment",
    number: "S1",
    title: "End-to-end office technology deployment",
    short: "Office deployment",
    situation:
      "A new office, a relocation or a new branch, with interiors, cabling, devices, printing and meeting rooms each handled by a different vendor.",
    approach:
      "One plan mapped to your floor plan. We sequence cabling with interiors, deliver configured devices, commission meeting rooms and hand over a working office.",
    combines: ["workplace", "network", "hardware", "design"],
    phases: [
      { name: "Plan", detail: "Seat, room and device plan drawn on your floor layout." },
      { name: "Cable", detail: "Structured cabling and racks, coordinated with interiors." },
      { name: "Equip", detail: "Computers, printers, AV and supplies, configured before arrival." },
      { name: "Commission", detail: "Network, Wi-Fi and conferencing tested room by room." },
      { name: "Handover", detail: "Documentation, training and day-one support on site." },
    ],
    outcomes: [
      "A working office on move-in day",
      "Meeting rooms that connect in one click",
      "One schedule, one bill of materials, one contact",
    ],
    enquiry: "office-setup",
  },
  {
    id: "enterprise-infrastructure",
    number: "S2",
    title: "Complete enterprise IT infrastructure",
    short: "Enterprise infrastructure",
    situation:
      "Infrastructure that grew piece by piece: unlabelled cabling, consumer-grade Wi-Fi, a server under a desk and no record of who configured what.",
    approach:
      "We survey everything, design the target state, then rebuild network, servers, security, devices and monitoring in phases, without stopping your operations.",
    combines: ["network", "hardware", "software"],
    phases: [
      { name: "Audit", detail: "Site survey, device inventory, risk and capacity assessment." },
      { name: "Design", detail: "Target topology, security zones, server and backup architecture." },
      { name: "Procure", detail: "Consolidated bill of materials, sourced and pre-configured." },
      { name: "Deploy", detail: "Phased cut-over planned around working hours." },
      { name: "Manage", detail: "Monitoring, documentation and maintenance support." },
    ],
    outcomes: [
      "A documented, secure, scalable network",
      "Reliable servers with tested backup and recovery",
      "One partner accountable for the whole estate",
    ],
    enquiry: "enterprise-it",
  },
  {
    id: "ai-operations",
    number: "S3",
    title: "AI-enabled business operations",
    short: "AI operations",
    situation:
      "Teams lose hours re-typing documents, answering repeat questions and assembling reports by hand, while useful data sits unused.",
    approach:
      "We identify the highest-leverage processes, connect AI to your existing data and software, and roll out with human review, measurement and governance.",
    combines: ["ai", "software", "design"],
    alsoDomains: ["whatsapp"],
    phases: [
      { name: "Discover", detail: "Process mapping and AI opportunity assessment." },
      { name: "Prepare", detail: "Data readiness, access and privacy review." },
      { name: "Prototype", detail: "A working pilot on your own data, measured against a baseline." },
      { name: "Integrate", detail: "Production integration with your systems and approvals." },
      { name: "Improve", detail: "Monitoring, evaluation and continuous refinement." },
    ],
    outcomes: [
      "Less manual processing and data entry",
      "Faster, consistent answers for staff and customers",
      "AI adoption with security and oversight",
    ],
    enquiry: "ai-software",
  },
  {
    id: "software-ecosystems",
    number: "S4",
    title: "Custom enterprise software ecosystems",
    short: "Software ecosystems",
    situation:
      "Operations spread across spreadsheets, disconnected apps and legacy software that nobody can change anymore.",
    approach:
      "We design one connected ecosystem of core platform, mobile apps, portals and integrations, built in modules so value arrives early and keeps growing.",
    combines: ["software", "design", "ai", "network"],
    phases: [
      { name: "Map", detail: "Processes, users, data flows and integration points." },
      { name: "Architect", detail: "Platform design, modules, security and hosting." },
      { name: "Build", detail: "Iterative releases with your team reviewing every sprint." },
      { name: "Integrate", detail: "Connections to finance, HR, legacy and third-party systems." },
      { name: "Evolve", detail: "Support, enhancements and analytics on real usage." },
    ],
    outcomes: [
      "One source of truth across departments",
      "Software shaped to your processes",
      "A platform your organisation owns and can extend",
    ],
    enquiry: "ai-software",
  },
  {
    id: "public-sector",
    number: "S5",
    title: "Digital transformation for government & institutions",
    short: "Public sector transformation",
    situation:
      "Paper files, manual approvals and services that require citizens to visit an office, on infrastructure that hasn't kept pace.",
    approach:
      "We digitise services end to end: accessible citizen and staff interfaces, workflow software, secure infrastructure and the hardware needed to run it, documented for audit.",
    combines: ["software", "design", "network", "hardware", "ai"],
    alsoDomains: ["whatsapp"],
    phases: [
      { name: "Study", detail: "Existing processes, stakeholders and compliance requirements." },
      { name: "Design", detail: "Accessible, multilingual-ready service and workflow design." },
      { name: "Build", detail: "Portals, workflow systems and dashboards." },
      { name: "Equip", detail: "Infrastructure, devices and connectivity for offices." },
      { name: "Train", detail: "Staff training, documentation and sustained support." },
    ],
    outcomes: [
      "Services delivered faster with full traceability",
      "Reduced paperwork and visits",
      "Secure, documented infrastructure",
    ],
    enquiry: "project",
  },
  {
    id: "education",
    number: "S6",
    title: "Technology for educational institutions",
    short: "Education technology",
    situation:
      "Campuses that need reliable Wi-Fi, computer labs, smart classrooms and administrative software, usually bought from many different vendors.",
    approach:
      "Campus networks, labs and classrooms, plus the software that runs admissions, academics and administration, planned as one roadmap and delivered in stages.",
    combines: ["network", "hardware", "workplace", "software", "design"],
    alsoDomains: ["whatsapp", "marketing"],
    phases: [
      { name: "Survey", detail: "Campus coverage, labs, classrooms and administrative needs." },
      { name: "Plan", detail: "Phased roadmap aligned to academic calendars and budgets." },
      { name: "Connect", detail: "Campus-wide network, Wi-Fi and security." },
      { name: "Equip", detail: "Computer labs, smart classrooms and conferencing." },
      { name: "Digitise", detail: "Admissions, academics, administration and portals." },
    ],
    outcomes: [
      "Reliable connectivity across the campus",
      "Labs and classrooms ready for modern teaching",
      "Administration running on connected software",
    ],
    enquiry: "enterprise-it",
  },
];

/** The delivery domains a solution involves, in domain order. */
export const solutionDomains = (s: Solution): CapabilityId[] => {
  const set = new Set<CapabilityId>([
    ...s.combines.map((l) => stackOrder.find((x) => x.id === l)!.domain),
    ...(s.alsoDomains ?? []),
  ]);
  const order: CapabilityId[] = ["software", "ai", "marketing", "whatsapp", "design", "hardware", "workplace"];
  return order.filter((d) => set.has(d));
};

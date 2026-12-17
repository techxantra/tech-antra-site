import type { CapabilityId, LayerId } from "./capabilities";
import type { EnquiryType } from "./enquiry";

/** "I'm looking for…" — plain-language entry points for visitors who know what they need. */
export const needs: { label: string; capability: CapabilityId; enquiry: EnquiryType; offer: string }[] = [
  { label: "Laptops & desktops for a team", capability: "hardware", enquiry: "hardware", offer: "laptops-desktops" },
  { label: "Servers, storage & backup", capability: "hardware", enquiry: "hardware", offer: "servers-backup" },
  { label: "Office network, Wi-Fi & cabling", capability: "hardware", enquiry: "enterprise-it", offer: "office-network" },
  { label: "A complete setup for a new office", capability: "workplace", enquiry: "office-setup", offer: "new-office" },
  { label: "Video conferencing for meeting rooms", capability: "workplace", enquiry: "office-setup", offer: "meeting-rooms" },
  { label: "Custom software or an ERP", capability: "software", enquiry: "ai-software", offer: "erp-custom-software" },
  { label: "A web or mobile application", capability: "software", enquiry: "project", offer: "web-mobile-app" },
  { label: "An AI assistant or automation", capability: "ai", enquiry: "ai-software", offer: "ai-assistant" },
  { label: "Dashboards & data analytics", capability: "ai", enquiry: "ai-software", offer: "dashboards" },
  { label: "A website, brand or UI/UX design", capability: "design", enquiry: "project", offer: "website" },
];

/** The System Map: a technology ecosystem drawn as lanes (layers) and nodes. */
export interface MapNode {
  id: string;
  label: string;
  lane: LayerId;
  col: number;
}

export const mapNodes: MapNode[] = [
  { id: "portal", label: "Staff portal", lane: "design", col: 0 },
  { id: "citizen", label: "Citizen app", lane: "design", col: 1 },
  { id: "website", label: "Website", lane: "design", col: 2 },
  { id: "brand", label: "Brand system", lane: "design", col: 3 },

  { id: "docai", label: "Document AI", lane: "ai", col: 0 },
  { id: "assistant", label: "Assistant", lane: "ai", col: 1 },
  { id: "forecast", label: "Forecasting", lane: "ai", col: 2 },
  { id: "automation", label: "Automations", lane: "ai", col: 3 },

  { id: "erp", label: "ERP core", lane: "software", col: 0 },
  { id: "workflow", label: "Workflow engine", lane: "software", col: 1 },
  { id: "apis", label: "APIs", lane: "software", col: 2 },
  { id: "warehouse", label: "Data warehouse", lane: "software", col: 3 },

  { id: "firewall", label: "Firewall", lane: "network", col: 0 },
  { id: "core", label: "Core switch", lane: "network", col: 1 },
  { id: "wifi", label: "Wi-Fi", lane: "network", col: 2 },
  { id: "links", label: "Site links", lane: "network", col: 3 },

  { id: "servers", label: "Servers", lane: "hardware", col: 0 },
  { id: "laptops", label: "Laptops", lane: "hardware", col: 1 },
  { id: "workstations", label: "Workstations", lane: "hardware", col: 2 },
  { id: "printers", label: "Printers", lane: "hardware", col: 3 },

  { id: "serverroom", label: "Server room", lane: "workplace", col: 0 },
  { id: "desks", label: "Desks", lane: "workplace", col: 1 },
  { id: "meeting", label: "Meeting rooms", lane: "workplace", col: 2 },
  { id: "reception", label: "Reception", lane: "workplace", col: 3 },
];

export const scenarios: {
  id: string;
  title: string;
  steps: { node: string; text: string }[];
}[] = [
  {
    id: "office",
    title: "Open a new office",
    steps: [
      { node: "desks", text: "Seats, rooms and cable routes drawn on the floor plan" },
      { node: "serverroom", text: "Rack, power and cooling planned for the server room" },
      { node: "core", text: "Structured cabling and core switching installed" },
      { node: "wifi", text: "Wi-Fi surveyed and tuned for every zone" },
      { node: "laptops", text: "Laptops imaged, configured and placed on desks" },
      { node: "printers", text: "Printing and scanning on the network" },
      { node: "meeting", text: "Meeting rooms commissioned for video calls" },
    ],
  },
  {
    id: "ai",
    title: "Automate operations with AI",
    steps: [
      { node: "erp", text: "Existing ERP and processes mapped" },
      { node: "warehouse", text: "Operational data consolidated and cleaned" },
      { node: "docai", text: "Incoming documents read and classified automatically" },
      { node: "automation", text: "Routine approvals routed, with human review" },
      { node: "forecast", text: "Demand and cash-flow forecasts generated" },
      { node: "portal", text: "Everything surfaced in one staff portal" },
    ],
  },
  {
    id: "public",
    title: "Digitise a public service",
    steps: [
      { node: "citizen", text: "Accessible citizen application designed and tested" },
      { node: "workflow", text: "Approvals moved from paper to a tracked workflow" },
      { node: "assistant", text: "An assistant answers common citizen questions" },
      { node: "apis", text: "Integration with existing departmental systems" },
      { node: "firewall", text: "Secured, segmented network perimeter" },
      { node: "servers", text: "Hosted on documented, backed-up servers" },
    ],
  },
  {
    id: "product",
    title: "Launch a digital product",
    steps: [
      { node: "brand", text: "Identity and design system created" },
      { node: "website", text: "Website and product interface designed" },
      { node: "apis", text: "Product platform and APIs engineered" },
      { node: "assistant", text: "AI features built into the product" },
      { node: "workstations", text: "Team equipped with the right machines" },
      { node: "links", text: "Reliable, secure connectivity for the team" },
    ],
  },
];

export const process = [
  { name: "Listen", detail: "We start with how your organisation works today, and where it needs to be." },
  { name: "Map", detail: "Space, machines, network, software, AI and experience, drawn as one system." },
  { name: "Engineer", detail: "Specifications, architecture and design, before anything is bought or built." },
  { name: "Deploy", detail: "Procured, built, installed, configured and tested around your working hours." },
  { name: "Sustain", detail: "Source code, documentation and training handed over, then support for as long as you need it." },
];

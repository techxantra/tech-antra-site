"use client";

import Link from "next/link";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { offerById } from "@/content/offers";
import { cn } from "@/lib/utils";

/**
 * "What it takes": each integrated solution drawn as the thing it delivers —
 * an office floor plan, a building section, a data flow — with every part
 * numbered. The numbered list beside it explains each part and links to the
 * service that orders it. Hovering either side highlights the other.
 */

type Item = {
  label: string;
  detail: string;
  /** Offer id from content/offers.ts — adds a "Quote" deep link. */
  offer?: string;
  /** Where the numbered pin sits in the drawing. */
  pin: [number, number];
  art: ReactNode;
};
type Kit = { caption: string; base: ReactNode; items: Item[] };

/* ── Drawing primitives (600 × 400 canvas, line style) ───────────────────── */

const T = ({ x, y, children, anchor = "start" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill="currentColor" stroke="none" fontSize="9" letterSpacing="0.08em">
    {children}
  </text>
);

const Monitor = ({ x, y, w = 26, h = 17 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="1.5" />
    <path d={`M${x + w / 2} ${y + h}v4M${x + w / 2 - 6} ${y + h + 4}h12`} />
  </g>
);

const DeskFront = ({ x, floor, w = 56 }: { x: number; floor: number; w?: number }) => (
  <path d={`M${x} ${floor - 26}h${w}M${x + 3} ${floor - 26}V${floor}M${x + w - 3} ${floor - 26}V${floor}`} />
);

const Rack = ({ x, y, w = 40, h = 80, units = 8 }: { x: number; y: number; w?: number; h?: number; units?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="2" />
    {Array.from({ length: units - 1 }, (_, i) => (
      <path key={i} d={`M${x + 4} ${y + ((i + 1) * h) / units}h${w - 8}`} />
    ))}
    {Array.from({ length: units }, (_, i) => (
      <circle key={i} cx={x + w - 8} cy={y + ((i + 0.5) * h) / units} r="1.3" fill="currentColor" stroke="none" />
    ))}
  </g>
);

const Bolt = ({ cx, y, h }: { cx: number; y: number; h: number }) => (
  <path d={`M${cx + 3} ${y + h * 0.2}L${cx - 4} ${y + h * 0.52}H${cx + 3}L${cx - 3} ${y + h * 0.84}`} />
);

const Ups = ({ x, y, w = 22, h = 36 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="2" />
    <Bolt cx={x + w / 2} y={y} h={h} />
  </g>
);

const Switch = ({ x, y, w = 44 }: { x: number; y: number; w?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height="9" rx="1.5" />
    {Array.from({ length: 6 }, (_, i) => (
      <rect key={i} x={x + 5 + i * 6} y={y + 3} width="3" height="3" fill="currentColor" stroke="none" />
    ))}
  </g>
);

/** Ceiling access point, seen from the side. */
const ApSide = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path d={`M${x - 8} ${y}a8 6 0 0 0 16 0`} />
    <path d={`M${x - 7} ${y + 12}q7 6 14 0M${x - 12} ${y + 18}q12 9 24 0`} opacity="0.7" />
  </g>
);

/** Access point on a floor plan, with its coverage. */
const ApPlan = ({ x, y, r = 66 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r="5" />
    <circle cx={x} cy={y} r="1.6" fill="currentColor" stroke="none" />
    <circle cx={x} cy={y} r={r} strokeDasharray="2 5" opacity="0.55" />
  </g>
);

const Browser = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="3" />
    <path d={`M${x} ${y + 11}h${w}`} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={x + 7 + i * 6} cy={y + 5.5} r="1.4" fill="currentColor" stroke="none" />
    ))}
  </g>
);

const Dashboard = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => {
  const base = y + h - 8;
  const bars = [0.35, 0.6, 0.45, 0.8, 0.65];
  const bw = (w * 0.45) / bars.length;
  return (
    <g>
      <Browser x={x} y={y} w={w} h={h} />
      {bars.map((b, i) => (
        <rect key={i} x={x + 8 + i * bw} y={base - b * (h - 26)} width={bw - 3} height={b * (h - 26)} fill="currentColor" stroke="none" opacity="0.8" />
      ))}
      <path
        d={`M${x + w * 0.55} ${base - 6}l${w * 0.09} -${(h - 26) * 0.4}l${w * 0.09} ${(h - 26) * 0.2}l${w * 0.09} -${(h - 26) * 0.5}l${w * 0.1} ${(h - 26) * 0.15}`}
      />
    </g>
  );
};

const Phone = ({ x, y, w = 22, h = 38 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="4" />
    <path d={`M${x + w / 2 - 4} ${y + h - 5}h8`} />
  </g>
);

const Doc = ({ x, y, w = 34, h = 44 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <path d={`M${x} ${y}h${w - 10}l10 10v${h - 10}h${-w}z`} />
    <path d={`M${x + w - 10} ${y}v10h10`} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${x + 6} ${y + 18 + i * 7}h${w - 12 - (i === 2 ? 8 : 0)}`} opacity="0.7" />
    ))}
  </g>
);

const Chat = ({ x, y, w = 40, h = 26 }: { x: number; y: number; w?: number; h?: number }) => (
  <path
    d={`M${x + 5} ${y}h${w - 10}a5 5 0 0 1 5 5v${h - 10}a5 5 0 0 1 -5 5h${-(w - 22)}l-9 7v-7h-6a5 5 0 0 1 -5 -5v${-(h - 10)}a5 5 0 0 1 5 -5z`}
  />
);

const Person = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r="6" />
    <path d={`M${x - 11} ${y + 21}a11 11 0 0 1 22 0`} />
  </g>
);

const Database = ({ x, y, w = 44, h = 34 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <ellipse cx={x + w / 2} cy={y} rx={w / 2} ry="6" />
    <path d={`M${x} ${y}v${h}a${w / 2} 6 0 0 0 ${w} 0v${-h}`} />
    <path d={`M${x} ${y + h / 2}a${w / 2} 6 0 0 0 ${w} 0`} opacity="0.7" />
  </g>
);

/** A cloud whose flat base runs from x+10 to x+66 (× s) at y. */
const Cloud = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    vectorEffect="non-scaling-stroke"
    d="M10 0H66A14 14 0 0 0 64 -28A22 22 0 0 0 24 -32A17 17 0 0 0 10 0Z"
  />
);

const Check = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r="7" />
    <path d={`M${x - 3.5} ${y}l2.5 2.6l4.5 -5`} />
  </g>
);

const Arrow = ({ x1, y, x2 }: { x1: number; y: number; x2: number }) => (
  <path d={`M${x1} ${y}H${x2}M${x2 - 5} ${y - 4}L${x2} ${y}L${x2 - 5} ${y + 4}`} />
);

const Cards = ({ x, y, labels }: { x: number; y: number; labels: string[] }) => (
  <g>
    {labels.map((l, i) => (
      <g key={l}>
        <rect x={x + i * 58} y={y} width="50" height="34" rx="3" />
        <T x={x + i * 58 + 25} y={y + 21} anchor="middle">
          {l}
        </T>
      </g>
    ))}
  </g>
);

/* ── The kits ─────────────────────────────────────────────────────────────── */

const clusters = [60, 160, 260].flatMap((cx) => [70, 170].map((cy) => [cx, cy] as const));

const kits: Record<string, Kit> = {
  "office-deployment": {
    caption:
      "Office floor plan: open workspace with desk clusters, a meeting room, printing, an IT room with the network rack, Wi-Fi coverage, cabling and a secured entrance.",
    base: (
      <g>
        <path d="M70 380H20V20H580V380H110" strokeWidth="3" />
        <path d="M70 380V344M70 344A36 36 0 0 1 106 380" opacity="0.5" />
        <path d="M390 20V170H462M494 170H580" strokeWidth="2" />
        <path d="M480 300H580M480 300V338" strokeWidth="2" />
        <path d="M36 296H128V322" strokeWidth="2.5" />
        <circle cx="82" cy="282" r="6" />
        <rect x="430" y="70" width="110" height="44" rx="10" />
        {[446, 472, 498, 524].map((x) => (
          <g key={x}>
            <circle cx={x} cy="60" r="6" />
            <circle cx={x} cy="124" r="6" />
          </g>
        ))}
        <T x={40} y={40}>OPEN WORKSPACE</T>
        <T x={404} y={38}>MEETING ROOM</T>
        <T x={524} y={313}>IT ROOM</T>
        <T x={140} y={312}>RECEPTION</T>
        <T x={60} y={396}>ENTRANCE</T>
      </g>
    ),
    items: [
      {
        label: "Workstations, ready on day one",
        detail: "Laptops or desktops for every seat, imaged and configured before they arrive.",
        offer: "laptops-desktops",
        pin: [145, 92],
        art: (
          <g>
            {clusters.map(([cx, cy]) => (
              <g key={`${cx}-${cy}`}>
                <rect x={cx} y={cy} width="70" height="44" rx="2" />
                <path d={`M${cx} ${cy + 22}h70`} />
                {[9, 43].flatMap((dx) => [15, 26].map((dy) => <rect key={`${dx}${dy}`} x={cx + dx} y={cy + dy} width="18" height="3" fill="currentColor" stroke="none" />))}
                {[18, 52].flatMap((dx) => [-8, 52].map((dy) => <circle key={`${dx}${dy}`} cx={cx + dx} cy={cy + dy} r="6" />))}
              </g>
            ))}
          </g>
        ),
      },
      {
        label: "Structured cabling",
        detail: "Every desk and room wired back to the rack, labelled and documented.",
        offer: "office-network",
        pin: [360, 250],
        art: (
          <g>
            <path d="M520 352H470V250H95V236M195 250V236M295 250V236M470 250V132" strokeDasharray="5 4" strokeWidth="1.6" />
            {[92, 192, 292].map((x) => (
              <rect key={x} x={x} y="230" width="6" height="6" fill="currentColor" stroke="none" />
            ))}
          </g>
        ),
      },
      {
        label: "Network rack & UPS",
        detail: "Firewall, switches and patch panels in one rack, on clean backup power.",
        offer: "office-network",
        pin: [507, 330],
        art: (
          <g>
            <rect x="520" y="318" width="40" height="48" rx="2" />
            <path d="M520 318L560 366M560 318L520 366" opacity="0.6" />
            <rect x="494" y="346" width="16" height="20" rx="1.5" />
            <Bolt cx={502} y={346} h={20} />
          </g>
        ),
      },
      {
        label: "Wi-Fi that covers every zone",
        detail: "Access points placed from a survey, so no desk or room drops out.",
        offer: "office-network",
        pin: [311, 131],
        art: (
          <g>
            <ApPlan x={145} y={145} r={70} />
            <ApPlan x={295} y={145} r={70} />
            <ApPlan x={430} y={290} r={60} />
          </g>
        ),
      },
      {
        label: "Meeting room, one-click calls",
        detail: "Display, camera and speakerphone, set up for your call platform.",
        offer: "meeting-rooms",
        pin: [412, 146],
        art: (
          <g>
            <path d="M398 66V118" strokeWidth="4" />
            <circle cx="399" cy="58" r="2.5" />
            <circle cx="485" cy="92" r="6" />
            <circle cx="485" cy="92" r="2" fill="currentColor" stroke="none" />
          </g>
        ),
      },
      {
        label: "Printing & scanning",
        detail: "A shared multifunction printer every user can print and scan to.",
        offer: "printers-peripherals",
        pin: [460, 190],
        art: (
          <g>
            <rect x="410" y="196" width="36" height="26" rx="2" />
            <rect x="416" y="202" width="24" height="8" />
            <path d="M416 216h24" opacity="0.6" />
          </g>
        ),
      },
      {
        label: "Secure entrance",
        detail: "CCTV over the entrance and reception, biometric access and attendance at the door.",
        offer: "cctv-access",
        pin: [146, 352],
        art: (
          <g>
            <circle cx="30" cy="262" r="5" />
            <path d="M34 265L118 300L76 352Z" fill="currentColor" fillOpacity="0.07" strokeDasharray="2 3" />
            <rect x="114" y="360" width="9" height="13" rx="1.5" />
            <circle cx="118.5" cy="366.5" r="2" />
          </g>
        ),
      },
    ],
  },

  "enterprise-infrastructure": {
    caption:
      "Cross-section of a three-level building: an internet line and firewall, a server rack with UPS on the ground floor, switches and Wi-Fi on every floor, computers on every desk, off-site backup and monitoring.",
    base: (
      <g>
        <path d="M20 360H580" strokeWidth="2" />
        <rect x="40" y="60" width="360" height="300" strokeWidth="2" />
        <path d="M34 60H406M40 160H400M40 260H400" strokeWidth="2" />
        <T x={48} y={76}>FLOOR 2</T>
        <T x={48} y={176}>FLOOR 1</T>
        <T x={48} y={276}>GROUND</T>
        <T x={244} y={392}>ISP LINE</T>
        <T x={476} y={168}>OFF-SITE</T>
      </g>
    ),
    items: [
      {
        label: "Internet line & firewall",
        detail: "Business connectivity behind a managed firewall with security zones.",
        offer: "office-network",
        pin: [206, 288],
        art: (
          <g>
            <path d="M238 400V322" strokeDasharray="5 4" />
            <rect x="220" y="300" width="36" height="22" rx="1.5" />
            <path d="M220 311H256M232 300V311M244 311V322" opacity="0.7" />
            <path d="M238 300V288H292" />
          </g>
        ),
      },
      {
        label: "Switches & riser cabling",
        detail: "A switch on every floor, wired back to the core through a documented riser.",
        offer: "office-network",
        pin: [388, 126],
        art: (
          <g>
            <Switch x={338} y={72} />
            <Switch x={338} y={172} />
            <path d="M360 81V172M360 181V290H336" strokeDasharray="5 4" />
          </g>
        ),
      },
      {
        label: "Wi-Fi on every floor",
        detail: "Ceiling access points planned for coverage and the number of users.",
        offer: "office-network",
        pin: [204, 84],
        art: (
          <g>
            <ApSide x={180} y={60} />
            <ApSide x={180} y={160} />
            <ApSide x={120} y={260} />
          </g>
        ),
      },
      {
        label: "Servers & storage",
        detail: "Application and file servers in a rack, sized for how you work.",
        offer: "servers-backup",
        pin: [352, 318],
        art: <Rack x={292} y={274} w={44} h={86} units={9} />,
      },
      {
        label: "UPS & power",
        detail: "Clean, backed-up power so a cut never takes the network down.",
        offer: "servers-backup",
        pin: [273, 308],
        art: <Ups x={262} y={322} w={22} h={38} />,
      },
      {
        label: "Off-site backup",
        detail: "Automatic copies to the cloud, restore-tested, not just switched on.",
        offer: "servers-backup",
        pin: [556, 112],
        art: (
          <g>
            <Cloud x={470} y={150} />
            <path d="M336 300H440V140H480" strokeDasharray="5 4" />
          </g>
        ),
      },
      {
        label: "Computers on every desk",
        detail: "Specified per role, imaged and recorded in an asset register.",
        offer: "laptops-desktops",
        pin: [100, 94],
        art: (
          <g>
            {[160, 260].flatMap((floor) =>
              [60, 140, 220].map((x) => (
                <g key={`${floor}-${x}`}>
                  <DeskFront x={x} floor={floor} />
                  <Monitor x={x + 15} y={floor - 47} />
                </g>
              )),
            )}
            {[60, 140].map((x) => (
              <g key={x}>
                <DeskFront x={x} floor={360} />
                <Monitor x={x + 15} y={313} />
              </g>
            ))}
          </g>
        ),
      },
      {
        label: "Monitoring & maintenance",
        detail: "Alerts before users notice, preventive visits and a record of every change.",
        offer: "it-maintenance",
        pin: [560, 280],
        art: (
          <g>
            <Dashboard x={450} y={280} w={110} h={76} />
            <path d="M336 340H450" strokeDasharray="5 4" />
          </g>
        ),
      },
    ],
  },

  "ai-operations": {
    caption:
      "Flow diagram: documents, spreadsheets, emails and WhatsApp messages flow into an AI layer connected to a knowledge base, with a human review step, and out into your software, dashboards and replies to customers.",
    base: (
      <g>
        <T x={40} y={22}>COMES IN</T>
        <T x={450} y={22}>GOES OUT</T>
        <g opacity="0.55">
          <path d="M92 58C165 58 165 160 230 160" />
          <path d="M92 120C165 120 165 175 230 175" />
          <path d="M92 209C165 209 165 195 230 195" />
          <path d="M92 275C165 275 165 212 230 212" />
        </g>
      </g>
    ),
    items: [
      {
        label: "Documents read automatically",
        detail: "Invoices, forms and records scanned or uploaded, with fields read automatically instead of re-typed.",
        offer: "document-automation",
        pin: [104, 40],
        art: (
          <g>
            <Doc x={50} y={36} />
            <rect x="48" y="104" width="40" height="32" rx="1.5" />
            <path d="M61 104V136M74 104V136M48 112H88M48 120H88M48 128H88" opacity="0.7" />
          </g>
        ),
      },
      {
        label: "Questions from email & WhatsApp",
        detail: "Repeat questions from staff and customers, picked up where they arrive.",
        offer: "ai-assistant",
        pin: [104, 200],
        art: (
          <g>
            <rect x="48" y="196" width="40" height="26" rx="2" />
            <path d="M48 196L68 211L88 196" />
            <Chat x={48} y={262} />
          </g>
        ),
      },
      {
        label: "An AI layer on your systems",
        detail: "Models connected to your software and data, with access and privacy reviewed.",
        offer: "ai-assistant",
        pin: [370, 130],
        art: (
          <g>
            <rect x="230" y="130" width="140" height="110" rx="16" />
            <T x={242} y={148}>AI LAYER</T>
            <rect x="278" y="163" width="44" height="44" rx="4" />
            <rect x="288" y="173" width="24" height="24" rx="2" />
            {[8, 17, 27, 36].map((o) => (
              <path key={o} d={`M${278 + o} 163v-6M${278 + o} 207v6M278 ${163 + o}h-6M322 ${163 + o}h6`} />
            ))}
          </g>
        ),
      },
      {
        label: "A knowledge base of your own data",
        detail: "Policies, records and documents the AI answers from, and cites.",
        offer: "ai-assistant",
        pin: [338, 300],
        art: (
          <g>
            <path d="M300 240V294" />
            <Database x={278} y={300} />
          </g>
        ),
      },
      {
        label: "Human review where it matters",
        detail: "Approvals before anything important goes out, with every decision logged.",
        pin: [276, 52],
        art: (
          <g>
            <Person x={300} y={48} />
            <Check x={320} y={44} />
            <path d="M300 76V130" strokeDasharray="4 4" />
          </g>
        ),
      },
      {
        label: "Entered into your software",
        detail: "Extracted data flows straight into your ERP, accounts or records system.",
        offer: "erp-custom-software",
        pin: [570, 150],
        art: (
          <g>
            <path d="M370 185H450" />
            <Browser x={450} y={150} w={120} h={72} />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <path d={`M462 ${174 + i * 14}h34`} opacity="0.7" />
                <rect x="504" y={170 + i * 14} width="54" height="8" rx="1" />
              </g>
            ))}
          </g>
        ),
      },
      {
        label: "Live dashboards & reports",
        detail: "Reports that build themselves, instead of being assembled by hand each week.",
        offer: "dashboards",
        pin: [570, 40],
        art: (
          <g>
            <path d="M370 150C410 150 410 76 450 76" />
            <Dashboard x={450} y={40} w={120} h={72} />
          </g>
        ),
      },
      {
        label: "Instant replies to customers",
        detail: "Answers on WhatsApp in seconds, handed to a person when needed.",
        offer: "whatsapp-business",
        pin: [572, 266],
        art: (
          <g>
            <path d="M370 220C410 220 410 288 460 288" />
            <Phone x={460} y={262} w={30} h={52} />
            <Chat x={500} y={268} w={62} h={26} />
          </g>
        ),
      },
    ],
  },

  "software-ecosystems": {
    caption:
      "Hub diagram: a core platform and database in secure cloud hosting, connected to business modules, a staff web portal, a mobile app, accounting and payment integrations, WhatsApp notifications and dashboards.",
    base: <g />,
    items: [
      {
        label: "One core platform & database",
        detail: "A single source of truth every department reads from and writes to.",
        offer: "erp-custom-software",
        pin: [336, 204],
        art: <Database x={278} y={196} h={36} />,
      },
      {
        label: "Modules for each process",
        detail: "Billing, stock, HR and more, built in stages so you see value early.",
        offer: "erp-custom-software",
        pin: [390, 40],
        art: (
          <g>
            <Cards x={213} y={40} labels={["BILLING", "STOCK", "HR"]} />
            <path d="M300 74V158" />
          </g>
        ),
      },
      {
        label: "Staff web portal",
        detail: "Role-based screens for every team, designed around how they actually work.",
        offer: "web-mobile-app",
        pin: [150, 90],
        art: (
          <g>
            <Browser x={40} y={90} w={110} h={72} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M52 ${114 + i * 12}h${70 - i * 14}`} opacity="0.7" />
            ))}
            <path d="M150 126C200 126 210 196 246 200" />
          </g>
        ),
      },
      {
        label: "Mobile app",
        detail: "For field teams and customers, on Android and iOS, working on patchy networks.",
        offer: "web-mobile-app",
        pin: [120, 266],
        art: (
          <g>
            <Phone x={80} y={270} w={30} h={52} />
            <path d="M110 296C180 296 200 232 248 228" />
          </g>
        ),
      },
      {
        label: "Integrations",
        detail: "Connected to Tally or your accounts package, payment gateways and legacy systems.",
        offer: "erp-custom-software",
        pin: [572, 88],
        art: (
          <g>
            <rect x="452" y="90" width="52" height="30" rx="3" />
            <T x={478} y={109} anchor="middle">TALLY</T>
            <rect x="512" y="90" width="52" height="30" rx="3" />
            <T x={538} y={109} anchor="middle">PAY</T>
            <path d="M452 105C400 105 392 196 356 200" />
          </g>
        ),
      },
      {
        label: "WhatsApp notifications",
        detail: "Invoices, reminders and status updates sent automatically from the platform.",
        offer: "whatsapp-business",
        pin: [550, 268],
        art: (
          <g>
            <Chat x={470} y={270} w={70} h={34} />
            <path d="M470 288C410 288 400 232 354 228" />
          </g>
        ),
      },
      {
        label: "Dashboards",
        detail: "Live figures for management, drawn from the same data everyone works on.",
        offer: "dashboards",
        pin: [366, 300],
        art: (
          <g>
            <path d="M300 248V300" />
            <Dashboard x={245} y={300} w={110} h={72} />
          </g>
        ),
      },
      {
        label: "Secure hosting & backup",
        detail: "Hosted, monitored and backed up, on the cloud or your own servers.",
        offer: "servers-backup",
        pin: [244, 176],
        art: <Cloud x={222} y={248} s={2.1} />,
      },
    ],
  },

  "public-sector": {
    caption:
      "Service journey: a citizen applies on an online portal or at a help-desk kiosk and gets WhatsApp updates; inside the department, files move digitally between officers for approval, on secure servers, office Wi-Fi and dashboards for officials.",
    base: (
      <g>
        <T x={30} y={30}>CITIZENS</T>
        <T x={180} y={30}>ONLINE</T>
        <T x={390} y={40}>DEPARTMENT OFFICE</T>
        <rect x="380" y="50" width="200" height="310" strokeWidth="2" />
        <path d="M380 200H580" strokeWidth="2" />
        <path d="M20 360H590" strokeWidth="2" />
        <Person x={70} y={84} />
        <Person x={112} y={286} />
      </g>
    ),
    items: [
      {
        label: "Online service portal",
        detail: "Apply, upload and track from a phone. Accessible, and ready for local languages.",
        offer: "website",
        pin: [336, 60],
        art: (
          <g>
            <Phone x={88} y={92} w={18} h={30} />
            <path d="M106 108H180" strokeDasharray="4 4" />
            <Browser x={180} y={60} w={150} h={96} />
            {[0, 1, 2].map((i) => (
              <rect key={i} x="192" y={82 + i * 16} width={110 - i * 20} height="9" rx="1" />
            ))}
            <rect x="192" y="132" width="40" height="13" rx="6.5" fill="currentColor" fillOpacity="0.15" />
          </g>
        ),
      },
      {
        label: "Status updates on WhatsApp",
        detail: "Citizens are told when an application moves, instead of visiting to ask.",
        offer: "whatsapp-business",
        pin: [300, 196],
        art: (
          <g>
            <Chat x={196} y={196} w={92} h={34} />
            <path d="M196 212C150 212 120 160 104 126" strokeDasharray="4 4" />
          </g>
        ),
      },
      {
        label: "Help desks & kiosks",
        detail: "Assisted counters for people who can't apply online, using the same system and record.",
        offer: "laptops-desktops",
        pin: [40, 250],
        art: (
          <g>
            <rect x="52" y="250" width="36" height="26" rx="2" />
            <path d="M70 276V352M56 352H84" />
          </g>
        ),
      },
      {
        label: "Files that move digitally",
        detail: "Applications routed desk to desk for scrutiny and approval, with a full audit trail.",
        offer: "erp-custom-software",
        pin: [548, 86],
        art: (
          <g>
            <path d="M330 108H380" strokeDasharray="4 4" />
            <Doc x={403} y={98} w={16} h={20} />
            <Arrow x1={432} y={110} x2={456} />
            <Arrow x1={492} y={110} x2={516} />
            <Check x={540} y={110} />
          </g>
        ),
      },
      {
        label: "Officer workstations",
        detail: "Computers and scanners for every desk in the workflow.",
        offer: "laptops-desktops",
        pin: [450, 166],
        art: (
          <g>
            {[396, 456, 516].map((x) => (
              <g key={x}>
                <DeskFront x={x} floor={200} w={48} />
                <Monitor x={x + 11} y={153} />
              </g>
            ))}
          </g>
        ),
      },
      {
        label: "Secure records & servers",
        detail: "Records stored securely, backed up and documented for audit.",
        offer: "servers-backup",
        pin: [418, 256],
        art: (
          <g>
            <Rack x={400} y={270} w={36} h={80} units={8} />
            <Database x={452} y={300} w={40} h={34} />
          </g>
        ),
      },
      {
        label: "Dashboards for officials",
        detail: "Pending files, turnaround times and service levels at a glance.",
        offer: "dashboards",
        pin: [572, 236],
        art: <Dashboard x={506} y={240} w={66} h={50} />,
      },
      {
        label: "Office network & Wi-Fi",
        detail: "Reliable connectivity for every desk, counter and server in the building.",
        offer: "office-network",
        pin: [556, 60],
        art: (
          <g>
            <ApSide x={530} y={50} />
            <ApSide x={540} y={200} />
          </g>
        ),
      },
    ],
  },

  education: {
    caption:
      "Campus plan: classrooms with interactive panels, a computer lab, campus-wide Wi-Fi, an admin office running admissions and fees software, a school website, WhatsApp updates for parents and CCTV with access control at the gate.",
    base: (
      <g>
        <path d="M12 12H588V388H520M470 388H12Z" strokeDasharray="6 5" opacity="0.6" />
        <rect x="464" y="380" width="6" height="12" />
        <rect x="520" y="380" width="6" height="12" />
        <rect x="30" y="30" width="260" height="140" strokeWidth="2" />
        <path d="M160 30V170" strokeWidth="2" />
        <rect x="320" y="30" width="250" height="140" strokeWidth="2" />
        <rect x="30" y="220" width="200" height="140" strokeWidth="2" />
        {[30, 160].flatMap((x0) =>
          [0, 1, 2].flatMap((c) =>
            [0, 1, 2].map((r) => <rect key={`${x0}${c}${r}`} x={x0 + 22 + c * 36} y={62 + r * 28} width="22" height="10" rx="1" />),
          ),
        )}
        {[64, 98, 132].map((y) => (
          <path key={y} d={`M340 ${y}H550`} />
        ))}
        <rect x="60" y="236" width="56" height="24" rx="1.5" />
        <rect x="140" y="236" width="56" height="24" rx="1.5" />
        <T x={40} y={162}>CLASSROOM</T>
        <T x={170} y={162}>CLASSROOM</T>
        <T x={330} y={162}>COMPUTER LAB</T>
        <T x={40} y={352}>ADMIN OFFICE</T>
        <T x={300} y={226}>ONLINE</T>
        <T x={424} y={382}>GATE</T>
      </g>
    ),
    items: [
      {
        label: "Smart classrooms",
        detail: "Interactive panels, room audio and document cameras teachers can use from day one.",
        offer: "smart-classrooms",
        pin: [142, 46],
        art: (
          <g>
            <path d="M60 37H130M190 37H260" strokeWidth="4" />
            {[40, 150, 170, 280].map((x) => (
              <circle key={x} cx={x} cy="40" r="3" />
            ))}
          </g>
        ),
      },
      {
        label: "Computer lab",
        detail: "Managed PCs on a lab network, easy to reset between classes.",
        offer: "smart-classrooms",
        pin: [556, 48],
        art: (
          <g>
            {[64, 98, 132].flatMap((y) =>
              [0, 1, 2, 3, 4, 5].map((i) => (
                <g key={`${y}${i}`}>
                  <rect x={346 + i * 34} y={y - 8} width="18" height="4" fill="currentColor" stroke="none" />
                  <circle cx={355 + i * 34} cy={y + 10} r="5" />
                </g>
              )),
            )}
          </g>
        ),
      },
      {
        label: "Campus-wide Wi-Fi",
        detail: "Coverage across classrooms, labs, offices and open areas, with separate staff and student access.",
        offer: "office-network",
        pin: [316, 180],
        art: (
          <g>
            <ApPlan x={160} y={100} r={74} />
            <ApPlan x={445} y={100} r={74} />
            <ApPlan x={130} y={290} r={66} />
            <ApPlan x={300} y={196} r={50} />
          </g>
        ),
      },
      {
        label: "Admissions, fees & results software",
        detail: "One system for the admin office, replacing registers and spreadsheets.",
        offer: "erp-custom-software",
        pin: [212, 292],
        art: (
          <g>
            <Browser x={52} y={278} w={156} h={52} />
            <T x={62} y={308}>ADMISSIONS · FEES · RESULTS</T>
            {[0, 1].map((i) => (
              <rect key={i} x={72 + i * 80} y="244" width="18" height="3" fill="currentColor" stroke="none" />
            ))}
          </g>
        ),
      },
      {
        label: "Secure gate & attendance",
        detail: "CCTV on the gate and corridors; biometric attendance for staff.",
        offer: "cctv-access",
        pin: [568, 334],
        art: (
          <g>
            <circle cx="556" cy="352" r="5" />
            <path d="M552 355L474 372L496 394Z" fill="currentColor" fillOpacity="0.07" strokeDasharray="2 3" />
            <rect x="226" y="296" width="8" height="12" rx="1.5" />
          </g>
        ),
      },
      {
        label: "Updates for parents on WhatsApp",
        detail: "Fees due, attendance and results sent automatically to every parent.",
        offer: "whatsapp-business",
        pin: [562, 244],
        art: (
          <g>
            <Phone x={420} y={250} w={28} h={48} />
            <Chat x={456} y={246} w={96} h={32} />
            <T x={466} y={265}>RESULTS ARE OUT</T>
          </g>
        ),
      },
      {
        label: "School website & admissions online",
        detail: "A clear website with online enquiries and applications during admission season.",
        offer: "website",
        pin: [402, 234],
        art: (
          <g>
            <Browser x={300} y={236} w={100} h={66} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M310 ${258 + i * 11}h${70 - i * 18}`} opacity="0.7" />
            ))}
          </g>
        ),
      },
    ],
  },
};

export const hasKit = (id: string) => id in kits;

export function SolutionKit({ id, title }: { id: string; title: string }) {
  const kit = kits[id];
  const [active, setActive] = useState<number | null>(null);
  const uid = useId();
  if (!kit) return null;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <figure className="lg:col-span-7">
        <div className="border border-rule bg-surface p-4 sm:p-6">
          <svg
            viewBox="0 0 600 400"
            role="img"
            aria-labelledby={`${uid}-t`}
            className="h-auto w-full text-fg select-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <title id={`${uid}-t`}>{kit.caption}</title>
            <g
              className="transition-opacity duration-300"
              style={{ color: "var(--color-mute)", opacity: active === null ? 1 : 0.45 }}
            >
              {kit.base}
            </g>
            {kit.items.map((it, i) => (
              <g
                key={it.label}
                className="transition-[opacity,color] duration-300"
                style={{
                  opacity: active === null || active === i ? 1 : 0.18,
                  color: active === i ? "var(--color-accent)" : undefined,
                }}
              >
                <g className="kit-item" style={{ "--i": i } as CSSProperties}>
                  {it.art}
                </g>
              </g>
            ))}
            {kit.items.map((it, i) => (
              <g
                key={it.label}
                aria-hidden="true"
                transform={`translate(${it.pin[0]} ${it.pin[1]})`}
                className="kit-pin cursor-pointer"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onClick={() => setActive((a) => (a === i ? null : i))}
              >
                <g style={{ "--i": i } as CSSProperties}>
                  <circle
                    r="10"
                    stroke="none"
                    className="transition-colors duration-300"
                    fill={active === i ? "var(--color-accent-fill)" : "var(--color-fg)"}
                  />
                  <text
                    y="3.6"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="500"
                    stroke="none"
                    fill={active === i ? "#fff" : "var(--color-canvas)"}
                  >
                    {i + 1}
                  </text>
                </g>
              </g>
            ))}
          </svg>
        </div>
        <figcaption className="mt-3 text-sm text-subtle">
          <span className="[@media(hover:none)]:hidden">Point at a number, or a line in the list,</span>
          <span className="hidden [@media(hover:none)]:inline">Tap a number, or a line in the list,</span> to see where
          each part sits.
        </figcaption>
      </figure>

      <div className="lg:col-span-5">
        <h3 className="label text-subtle">
          What it takes <span className="sr-only">: {title}</span>
        </h3>
        <ol className="mt-4 border-t border-rule">
          {kit.items.map((it, i) => {
            const offer = offerById(it.offer);
            return (
              <li
                key={it.label}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className={cn(
                  "grid grid-cols-[1.75rem_1fr_auto] items-start gap-x-3 border-b border-rule py-3.5 transition-colors duration-300",
                  active === i && "bg-surface",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 flex size-6 items-center justify-center rounded-full text-[0.75rem] transition-colors duration-300",
                    active === i ? "bg-accent-fill text-white" : "bg-fg text-canvas",
                  )}
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block leading-snug">{it.label}</span>
                  <span className="mt-1 block text-sm text-mute">{it.detail}</span>
                </span>
                {offer && (
                  <Link
                    href={`/contact?offer=${offer.id}`}
                    className="group/q mt-0.5 inline-flex min-h-6 items-center gap-1 text-sm whitespace-nowrap underline decoration-fg/30 underline-offset-4 transition-colors hover:decoration-fg"
                  >
                    Quote<span className="sr-only">: {offer.title}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

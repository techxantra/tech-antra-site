# Techxantra — website

**Techxantra — Tech Solutions & More.** A technology solutions provider headquartered in Guwahati, Assam, delivering across Northeast India and India. Registered on GeM (Government e-Marketplace).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (pages prerender as static HTML)
npm start
```

---

## Before launch

### Contact form → techxantra@gmail.com

Copy `.env.example` to `.env.local` and fill in **one** delivery option:

- **Gmail SMTP.**
  1. Turn on 2-Step Verification for the Gmail account.
  2. Create an **App Password** (Google Account → Security → App passwords).
  3. Set `SMTP_USER=techxantra@gmail.com` and `SMTP_PASS=<16-character app password>`.
- **Resend.** For hosts that block SMTP: set `RESEND_API_KEY` and `RESEND_FROM` (needs a verified domain).

Each enquiry arrives as an email with a reference number, every form field, and *Reply-To* set to the enquirer. `ENQUIRY_TO` changes the inbox, and `ENQUIRY_WEBHOOK_URL` can also copy each enquiry to a CRM or Slack.

Without any of these settings, submissions are only logged on the server (development only). See `src/lib/mail.ts` and `src/app/api/enquiry/route.ts`.

### Placeholders

Facts that weren't provided have **not** been invented. Each is an editable placeholder in square brackets, shown on the site with a dashed blue outline.

| What | Where |
| --- | --- |
| Phone, WhatsApp (and their `…Href` links), hours, response time | `src/content/site.ts` → `contact` |
| Proprietor name, founding year, team, GSTIN, certifications, OEM partners, service area | `src/content/site.ts` → `legalName`, `facts` (shown on /about) |
| Production URL (metadata, sitemap, social card) | `src/content/site.ts` → `url` |
| Logo | `StackGlyph` / `Wordmark` in `src/components/ui/Wordmark.tsx`, plus `src/app/icon.svg` |
| Case studies / client names | Not included. Add them only once they're confirmed. |

---

## What the site says

- **Solutions = what Techxantra provides.** Seven delivery domains (`src/content/capabilities.ts`), shown on the home page directly under the hero ("What we deliver.") and in detail on /what-we-do:
  - 01 Software & Digital Systems
  - 02 AI & Intelligent Automation
  - 03 Digital Marketing & Growth
  - 04 WhatsApp Business & Communication
  - 05 Digital Experience & Design
  - 06 Hardware & IT Infrastructure
  - 07 Office Solutions & Procurement
- **Industries = who Techxantra serves.** Eight sectors (`src/content/industries.ts`): Government & Public Sector (GeM note), Education, Healthcare, Enterprise & Corporate, Banking & Financial Services, Retail & Commercial, Startups & Emerging Businesses, Hospitality & F&B.
- **Integrated solutions** (/solutions) are recurring problems solved by combining domains.
- **Software catalogue.** The "Systems we build" list in the software domain covers school/college management, HR & payroll, hospital, hotel PMS, restaurant POS, government portals, accessibility audits and more.

---

## Visual identity

- **Feel:** dark, cinematic, experimental Swiss editorial meets future tech. Brutalist type, precise layouts, thin separators, numbered sections.
- **Colour:**
  - Backgrounds `#08090C` and `#101116`.
  - Text `#F3F2EE` and `#A1A2AA`.
  - Accents: Electric Blue `#286BFF`, Neon Violet `#782CFF`, Electric Purple `#A33FFF`.
  - Borders `rgba(255,255,255,0.14)`.
  - Gradients appear only as atmosphere, light trails and interactive light. No orange.
- **Type:**
  - **Anton** for oversized condensed uppercase display, solid and outlined.
  - **Space Grotesk** for body text.
  - **IBM Plex Mono** for labels.
- **Signature visuals:**
  - **Home: The Stack.** A live, exploded six-layer axonometric (Three.js) whose callouts link into the domains.
  - **Industries: "Every sector needs systems."** Shown over a cursor-reactive WebGL particle terrain.
  - **Sector terrains.** Each industry gets its own generated SVG terrain, sharing the same height function as the particle field.
- **Motion:**
  - GSAP masked line reveals, scroll parallax and mask reveals, spotlight hover lighting, magnetic buttons and an animated nav indicator.
  - A scroll-driven light sweep through the footer wordmark.
  - **Reduced motion** shows static SVG fallbacks and disables reveals and loops.

---

## Architecture

- Next.js 16 (App Router, Cache Components), React 19, TypeScript and Tailwind CSS 4.
- GSAP (ScrollTrigger, SplitText) and Motion.
- Three.js is loaded on demand in its own chunk and paused off screen.
- Native scrolling (no Lenis).

```
src/
  content/        ← all copy & company data (edit here, not in components)
  app/            ← routes: / what-we-do solutions industries about contact, api/enquiry
  components/
    stack/        ← The Stack: geometry, WebGL scene, SVG drawing
    wave/         ← particle terrain (WebGL) + its SVG twin (Topography)
    home/ industries/ capabilities/ solutions/ contact/ layout/ ui/
  lib/            ← gsap setup, hooks, mail delivery
```

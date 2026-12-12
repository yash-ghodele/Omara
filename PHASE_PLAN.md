# Phase plan: Omara brand identity website

Version v1.0 draft · 12 Dec 2026 · TCU

Each phase ends on a Netlify deploy preview that Shubham approves, and Omara signs off on the phases marked ✍. No phase starts until the one before it is signed off. Weeks count from the date Omara approves the quote (W1). If W1 starts on 15 Dec 2026, launch lands around the end of January 2027, close to the 10 Jan 2027 renewal of the social media agreement. That makes the website a natural add-on in the renewal conversation.

| Phase | Name                           | Weeks   | Gate                         |
| ----- | ------------------------------ | ------- | ---------------------------- |
| 0     | Discovery, assets and sign-off | W1      | ✍ Answers + assets received |
| 1     | Foundation                     | W2      | Preview approved             |
| 2     | Core pages                     | W3–W4   | ✍ Design and copy approved  |
| 3     | Interactive features           | W5–W6   | Preview approved             |
| 4     | Leads, SEO, CMS, launch        | W7      | ✍ Go-live approved          |
| 5     | Growth (after launch)          | Monthly | Monthly report               |

---

## Phase 0 · Discovery, assets and sign-off (W1)

**Tasks**

- Send Omara the open questions (`memory/open-questions.md`) and collect the answers.
- Get the official logo files (vector/PNG); sample the colours and lock the palette (update `DESIGN.md` §2 and `memory/brand.md`).
- Confirm the domain, the WhatsApp number, the lead owner, hours and the exact address and map pin.
- Confirm the Protect warranty in writing; confirm the coating product and any dealer authorisation.
- Plan and book the showroom and room-set shoot (TCU production): fabric macros, room sets, team, the Protect process, 6–8 video loops.
- Collect: product/fabric list with images, 3+ real-home projects (with customer consent), Google review link.
- Quote and scope signed as an additional service.

**Deliverables:** answered question list · locked palette · asset folder · signed scope.
**Done when:** every **blocking** open question is answered and the shoot date is fixed.

## Phase 1 · Foundation (W2)

**Tasks**

- Create the Next.js (App Router, TS) repo; Tailwind v4 theme tokens from `DESIGN.md`; fonts via `next/font`.
- Layout: header, mobile menu, footer, WhatsApp FAB, cookie notice.
- `content/` files typed with TypeScript: `site.ts`, `categories.ts`, `fabrics.ts`, `rooms.ts`, `projects.ts`, `faqs.ts`, `services.ts`.
- Empty routes for every page in the site map; `not-found`, `sitemap.ts`, `robots.ts`.
- Netlify connected with deploy previews; env variables set; ESLint, Prettier, Playwright smoke test.
- Motion utilities: reveal, drape reveal, reduced-motion hook.

**Done when:** every route renders with real navigation on mobile and desktop, the preview URL works, and Lighthouse on the empty pages is 95+.

## Phase 2 · Core pages (W3–W4) ✍

**Tasks**

- Home (all 9 sections), Collections + category pages with filters, Story, Services, Visit, FAQ, Privacy, Terms.
- Product cards + shortlist (local storage) + shortlist drawer + "Send on WhatsApp".
- Real photography placed; temporary AI placeholders only where the shoot is pending, listed in `progress.md`.
- Copy from `memory/content.md`, reviewed by Shubham, then Omara.

**Done when:** Omara approves the design and copy on the preview; no lorem ipsum remains; category pages have buying guides and FAQs; mobile layouts are checked on a mid-range Android.

## Phase 3 · Interactive features (W5–W6)

**Tasks**

- **Room Studio:** 4 scenes with layered assets (curtains, sofa, rug, bedding), swatch rail, layer tabs, light toggle, save look, 1080×1350 share image, "Book this look".
- **Protect page:** stain demo (drag interaction + slider fallback), how it works, FAQs, warranty block behind `PROTECT_WARRANTY_YEARS`.
- Before/after slider for Real homes; project pages.
- Home Studio teaser wired to the same engine.
- Analytics events for Studio, stain demo and shortlist (`PRD.md` §12).

**Done when:** a swatch swap takes < 150 ms on a mid-range Android; the Studio first load is < 1.5 MB; both interactives work by keyboard and with reduced motion; the share image downloads on Android and iOS.

## Phase 4 · Leads, SEO, CMS, launch (W7) ✍

**Tasks**

- Booking wizard + Protect booking + trade form → Server Action → n8n → Google Sheet "Omara Leads" + instant alert to the lead owner + a daily digest.
- Honeypot, rate limit, +91 phone check; thank-you screen with the WhatsApp fallback.
- SEO: metadata, OG images, JSON-LD (`HomeGoodsStore`, `Service`, `FAQPage`); Google Business Profile linked; Search Console + sitemap submitted.
- GA4, Meta Pixel (`Lead`, `Contact`), Clarity; consent wiring.
- Sanity CMS for fabrics, projects, FAQs and announcements (if D-05 is confirmed) through the typed adapter.
- Hindi/Marathi language toggle, if OQ-12 = yes (otherwise it moves to Phase 5).
- Full QA: links, forms end-to-end, 404s, Lighthouse 90+ on the key pages, accessibility pass.
- Point the domain, set up HTTPS, redirect www/non-www.
- Short handover video for Omara: how to read leads, how to edit content.

**Done when:** a test lead from every form reaches the Sheet and the alert within 1 minute; Lighthouse 90+ on Home/Studio/Protect/Book; Omara approves going live.

## Phase 5 · Growth (monthly, after launch)

- Monthly report: leads by source, Studio use, Protect bookings, top pages, search ranks.
- One buying guide or real-home story a month (SEO).
- Seasonal edits: Diwali, wedding season, griha pravesh, monsoon (Protect).
- Link Instagram bio and reel CTAs to the matching pages with UTMs (`?utm_source=instagram&utm_campaign=...`).
- Later ideas: upload-your-room try-on (AI), a WhatsApp catalogue sync, appointment reminders through n8n.

---

## RACI

| Activity              | Shubham (TCU) | TCU dev | TCU design/production | Omara        |
| --------------------- | ------------- | ------- | --------------------- | ------------ |
| Open questions, facts | A             | I       | I                     | R            |
| Shoot and assets      | A             | I       | R                     | C            |
| Design and copy       | A             | C       | R                     | C (sign-off) |
| Build                 | A             | R       | C                     | I            |
| Lead follow-up        | I             | I       | I                     | R/A          |
| Go-live               | A             | R       | C                     | C (sign-off) |

R = does it · A = accountable · C = consulted · I = informed

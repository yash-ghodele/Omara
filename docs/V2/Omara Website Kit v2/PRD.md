# PRD: Omara Home Furnishings brand identity website

|          |                                                                      |
| -------- | -------------------------------------------------------------------- |
| Product  | omara website (working domain: to be confirmed, see OQ-01)           |
| Client   | Omara Home Furnishings, Jalna Road, CIDCO, Chhatrapati Sambhajinagar |
| Built by | The Creative Unit (TCU)                                              |
| Owner    | Shubham S. Toke (TCU)                                                |
| Version  | v1.0 draft · 12 Dec 2026                                             |
| Status   | Draft, waiting for Omara's answers to the open questions             |

---

## 1. Summary

Omara is a premium home furnishings store and styling service in Chhatrapati Sambhajinagar. It sells curtains, blinds, rugs and carpets, bedsheets and quilts, sofa covers and decor, and offers **Omara Protect**, an at-home nano stain- and water-repellent coating for curtains and sofas.

Omara recently rebranded from its earlier Sheetal Decor / D'Decor-era identity. The website should be the brand's permanent home: a dynamic, interactive site that makes the premium promise ("Designed for homes with taste") visible, lets people play with fabrics and rooms, and turns interest into booked home visits and WhatsApp conversations.

## 2. Background and problem

1. **The rebrand reset Omara's reach.** On Instagram, reels from before the rebrand reached 22K–71K views. Reels posted since get double-digit likes. The new name has no home that explains who Omara is, or that it is the same trusted store.
2. **The premium claim isn't backed up yet.** The bio promises luxury and refined living, but nowhere shows the range, the showroom, the craft or the proof (real homes, reviews).
3. **Nobody owns leads.** Omara has no dedicated salesperson. Enquiries arrive scattered across Instagram DMs, WhatsApp and walk-ins, and get lost. The site has to capture, tag and route every lead automatically.
4. **There's a local rival.** Palette Furnishings, in the same city, sells itself as a one-stop vendor. Omara needs an ownable local position: the widest premium range, a real showroom, an in-home service, and the Protect coating.
5. **Instagram alone can't be searched.** People searching Google for "curtains in Aurangabad", "sofa cover near me" or "blinds CIDCO" find nothing about Omara.

## 3. Goals and success metrics

| #   | Goal                     | Metric                                                 | Target (first 90 days after launch)                        |
| --- | ------------------------ | ------------------------------------------------------ | ---------------------------------------------------------- |
| G1  | Turn visitors into leads | Home-visit bookings + WhatsApp enquiries from the site | 40+ qualified leads a month by month 3                     |
| G2  | Make the rebrand clear   | Visitors who reach the "Our story" section             | 35%+ of home page sessions                                 |
| G3  | Win local search         | Google ranking for core local terms (see §11)          | Top 10 for 5 terms; Google Business Profile linked         |
| G4  | Back up "premium"        | Time on site; Room Studio use                          | 1 min 30 s+ average; 25%+ of sessions open the Room Studio |
| G5  | Sell Omara Protect       | Protect bookings from the site                         | 10+ a month                                                |
| G6  | Speed on phones          | Core Web Vitals (mobile)                               | LCP < 2.5 s, INP < 200 ms, CLS < 0.1                       |

## 4. Non-goals (v1)

- No online checkout or payments. Furnishing is measured and quoted; the site books visits instead of selling carts.
- No live stock or pricing system. Price "from ₹X" bands only, if Omara approves (OQ-09).
- No customer accounts or logins.
- No use of D'Decor's name, logo or imagery (it's a third-party trademark; see D-07).
- No Instagram auto-posting from the site.

## 5. Audience

| Persona                                | Who                                                                                                                   | Wants                                        | What the site must do                                                    |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------ |
| P1 · The home upgrader                 | Homeowner aged 25–45 in CSN (incl. newly married couples and modern urban families), redoing a living room or bedroom | Ideas, confidence, a trusted local store     | Inspire (Room Studio, lookbook), show range, book a visit                |
| P2 · The new-flat family               | Just bought or is handing over a flat, furnishing it all at once                                                      | A single vendor, budget clarity, speed       | "Whole-home" package story, room-by-room checklist, visit booking        |
| P3 · The interior designer / architect | Trade buyers who send clients                                                                                         | Catalogue access, sampling, reliable fitting | Trade enquiry form, swatch request, fabric details                       |
| P4 · The returning customer            | Bought from the store under its old name                                                                              | Reassurance it's the same store              | Visible "Formerly Sheetal Decor" line (if approved, OQ-06), same address |
| P5 · The Protect buyer                 | Has kids, pets or light fabrics; hates dry-cleaning                                                                   | Proof it works, warranty, price              | Interactive stain demo, FAQ, warranty terms, booking                     |
| P6 · The gifter / occasion shopper     | Diwali, wedding, griha pravesh                                                                                        | Bedsheets, quilts, rugs as gifts             | Occasion edits, WhatsApp order enquiry                                   |

Language: English first. Hindi (Hinglish) lines appear in the UI the same way they do in the reels. A full Hindi/Marathi toggle comes in Phase 4 (OQ-12).

## 6. Positioning and core message

- **Promise:** Designed for homes with taste.
- **Proof points:** the widest premium range in the city · a real showroom with styled room sets · measurement, stitching and fitting at your home · Omara Protect for fabrics that stay new.
- **Brand line options** (to test): "Designed for homes with taste." · "Your home, finished beautifully." · "Ghar wahi, ehsaas naya."
- **Tone:** calm, assured, warm, never shouty. No discount-led messaging on brand pages (a stated preference from the Protect reels).

## 7. Site map

```
/                       Home
/collections            Collection explorer (filterable)
/collections/[slug]     Curtains · Blinds · Rugs & carpets · Bedsheets & quilts · Sofa covers · Decor
/studio                 Room Studio (interactive fabric and room visualiser)
/protect                Omara Protect (coating service, stain demo, warranty, booking)
/homes                  Real homes / lookbook (projects, before/after)
/homes/[slug]           Single project story
/story                  Our story (rebrand, values, showroom, team)
/services               Measurement, stitching, fitting, styling consult, whole-home package
/trade                  For professionals: designers & stylists, boutique hotels & luxury stays, staging professionals, resellers
/visit                  Showroom: map, hours, directions, booking
/book                   Book a home visit (multi-step form)
/faq                    FAQs
/privacy                Privacy policy
/terms                  Terms (incl. Protect warranty terms once confirmed)
404
```

## 8. Functional requirements

Priority: **M** must have for launch · **S** should have · **C** could have (later phase).

### 8.1 Global

| ID  | Requirement                                                                                                           | Priority |
| --- | --------------------------------------------------------------------------------------------------------------------- | -------- |
| R1  | Sticky header: logo, nav, "Book a visit" button; full-screen menu on mobile                                           | M        |
| R2  | Floating WhatsApp button on every page that opens a prefilled message saying which page the visitor was on            | M        |
| R3  | Footer: address, map link, hours, phone, WhatsApp, Instagram, Google review link, "Built by The Creative Unit" credit | M        |
| R4  | Smooth page transitions and scroll reveals that respect `prefers-reduced-motion`                                      | M        |
| R5  | Every phone number is a `tel:` link and every address opens Google Maps                                               | M        |
| R6  | Cookie/consent notice for analytics (Meta Pixel, GA4)                                                                 | M        |

### 8.2 Home

| ID  | Requirement                                                                                                                                       | Priority |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| R7  | Hero: full-bleed muted video loop of the styled showroom or a styled room, the brand line, and two CTAs (Explore collections / Book a home visit) | M        |
| R8  | "Shop by room" strip: Living, Bedroom, Dining, Kids, plus the matching categories                                                                 | M        |
| R9  | Room Studio teaser: a small interactive swatch switcher on a hero room image                                                                      | M        |
| R10 | Omara Protect band: a short stain-beading clip (reuse the reel 1/reel 2 hero shot) with a link to /protect                                        | M        |
| R11 | Rebrand story band: "A new name, the same craft" (wording depends on OQ-06)                                                                       | M        |
| R12 | Real homes carousel (3–6 projects) and Google review quotes (pulled live or entered by hand, see R40)                                             | S        |
| R13 | Instagram feed strip (latest 6 posts)                                                                                                             | S        |
| R14 | Showroom visit band with map and opening hours                                                                                                    | M        |

### 8.3 Collections

| ID  | Requirement                                                                                                                                                             | Priority |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| R15 | Collection explorer with filters: category, room, colour family, fabric (sheer, blackout, velvet, linen, cotton, silk-blend), style (classic, modern, minimal, festive) | M        |
| R16 | Product/fabric card: image, name, fabric, colour family, "Add to my shortlist"                                                                                          | M        |
| R17 | **Shortlist:** a saved list (in local storage) that can be sent to Omara on WhatsApp in one tap or attached to a visit booking                                          | M        |
| R18 | Category pages with intro copy, a buying guide (e.g. sheer vs blackout, how to measure) and FAQs, written for SEO                                                       | M        |
| R19 | "Request swatches at home" button on every fabric                                                                                                                       | S        |

### 8.4 Room Studio (signature interactive feature)

| ID  | Requirement                                                                                                                                              | Priority |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| R20 | 3–4 preset room scenes (living room, bedroom, dining, kids' room), each with separate layers for curtains, sofa cover, rug and bedsheet                  | M        |
| R21 | The visitor taps a swatch to recolour or re-texture a layer in real time (pre-rendered layer images + CSS blend/mask, or WebGL); swaps take under 150 ms | M        |
| R22 | Light toggle (morning / evening / night) shows how sheer and blackout fabrics behave                                                                     | S        |
| R23 | "Save this look": saves the combination to the shortlist and makes a shareable image (1080×1350) and link                                                | M        |
| R24 | "Book this look": opens /book with the combination already attached                                                                                      | M        |
| R25 | Upload your own room photo and try curtains on it (AI-assisted)                                                                                          | C        |

### 8.5 Omara Protect

| ID  | Requirement                                                                                                                                                                 | Priority |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| R26 | Interactive stain demo: before/after slider or drag-a-drop interaction showing chai, coffee, water and haldi beading on treated fabric versus soaking into untreated fabric | M        |
| R27 | How it works in 4 steps (inspection → coating at home → curing → wipe-clean care)                                                                                           | M        |
| R28 | What it covers: curtains, sofas/sofa covers, (other fabrics, OQ-04)                                                                                                         | M        |
| R29 | Warranty block that is **only shown once the term is confirmed in writing** (`PROTECT_WARRANTY_YEARS` setting; see OQ-03)                                                   | M        |
| R30 | Price band or "from" price if approved (OQ-09); otherwise "Get a quote"                                                                                                     | S        |
| R31 | Protect booking form (sofa seats, curtain panels, preferred date)                                                                                                           | M        |
| R32 | Protect FAQs: safety for kids and pets, fabric feel, breathability, re-coating, care                                                                                        | M        |

### 8.6 Real homes, story, services, trade

| ID  | Requirement                                                                                                                                                                                                                                 | Priority                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| R33 | Project stories: room, products used, before/after slider, customer quote (with consent)                                                                                                                                                    | S (M if 3+ projects are ready) |
| R34 | Our story: rebrand timeline, values, showroom gallery, team or founder (on camera content was a gap in the Instagram audit)                                                                                                                 | M                              |
| R35 | Services: measurement, custom stitching, fitting/installation, styling consult, whole-home package, Protect                                                                                                                                 | M                              |
| R36 | "For professionals" page: a segment per secondary audience (designers & stylists, boutique hotels & luxury stays, real estate staging, home décor resellers), benefits, sampling, project support, one enquiry form with a "You are…" field | S                              |

### 8.7 Booking and leads

| ID  | Requirement                                                                                                                                                                                                                  | Priority |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| R37 | /book multi-step form: (1) what (categories, Protect, styling); (2) rooms; (3) area of the city + address; (4) date/time slot; (5) name, phone (required), WhatsApp opt-in. Shortlist and Studio look attached automatically | M        |
| R38 | Lead routing: the Server Action sends to an n8n webhook, which (a) adds a row to a Google Sheet "Omara Leads", (b) sends a WhatsApp/email alert to Omara's chosen contact (OQ-08), and (c) tags the source (page, UTM, form) | M        |
| R39 | Thank-you screen with "Continue on WhatsApp" (prefilled) so no lead is lost if the webhook fails                                                                                                                             | M        |
| R40 | Google reviews: show the live rating and 3 recent reviews (Places API or entered by hand); no invented reviews                                                                                                               | S        |
| R41 | Spam protection: honeypot, rate limit per IP, phone format check (+91)                                                                                                                                                       | M        |

### 8.8 Content management

| ID  | Requirement                                                                                                         | Priority |
| --- | ------------------------------------------------------------------------------------------------------------------- | -------- |
| R42 | v1: all content in typed files under `content/` (as on the TCU site)                                                | M        |
| R43 | Phase 4: a headless CMS (Sanity, see D-05) so Omara or TCU can add fabrics, projects and offers without a developer | S        |

## 9. Content requirements

- **Photography:** a professional showroom and room-set shoot (TCU production) is needed before Phase 2 design sign-off. AI-generated imagery (Higgsfield / GPT Image) only for the Room Studio base scenes and abstract textures, labelled internally and never passed off as a real customer home.
- **Product data:** for each fabric or product: name, category, fabric type, colour family, room tags, image (square + 4:5), and optional "from" price.
- **Copy:** English, with selected Hinglish lines (see `memory/content.md`). No discount language on brand pages.
- **Proof:** at least 3 real-home projects and 5 Google reviews by launch (OQ-10).
- **Legal:** privacy policy (DPDP Act 2023 aware: consent for marketing messages, purpose of data use, contact for deletion).

## 10. Technical requirements

Same core stack as the TCU website, so TCU maintains one way of building.

| Layer          | Choice                                                                                                                                                    |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework      | Next.js (current stable), App Router, React 19, TypeScript                                                                                                |
| Styling        | Tailwind CSS v4 with the brand colours, type and spacing as theme tokens                                                                                  |
| Fonts          | Playfair Display Italic (`next/font/google`) for headings; Lato 2.0 400/500/800/900 self-hosted (`next/font/local`) for UI/body, per the brand guidelines |
| Motion         | Motion for React (`motion`) for reveals and transitions; Lenis for smooth scroll (switched off when reduced motion is on)                                 |
| Room Studio    | Pre-rendered layered images with CSS masks / `mix-blend-mode`, behind a Canvas 2D or PixiJS renderer if texture swaps need it. No heavy 3D for v1         |
| Images / video | `next/image` (AVIF/WebP, set sizes); short muted MP4/WebM loops with posters, played only when on screen                                                  |
| Forms          | React Hook Form + Zod, sent by a Server Action                                                                                                            |
| Leads          | n8n webhook → Google Sheet "Omara Leads" + alert to Omara                                                                                                 |
| CMS (Phase 4)  | Sanity (free tier), content kept in a typed adapter so components never change                                                                            |
| Analytics      | GA4 (`@next/third-parties`), Meta Pixel, Microsoft Clarity (heatmaps)                                                                                     |
| Hosting        | Netlify with deploy previews per pull request                                                                                                             |
| Code           | GitHub, ESLint, Prettier, Playwright smoke tests                                                                                                          |

### Project structure

```
app/
  layout.tsx  page.tsx  not-found.tsx  sitemap.ts  robots.ts
  collections/page.tsx  collections/[slug]/page.tsx
  studio/page.tsx  protect/page.tsx
  homes/page.tsx  homes/[slug]/page.tsx
  story/page.tsx  services/page.tsx  trade/page.tsx
  visit/page.tsx  book/page.tsx  faq/page.tsx
  privacy/page.tsx  terms/page.tsx
  actions/submit-booking.ts  actions/submit-trade.ts
components/   Header, MobileMenu, Hero, RoomStrip, SwatchPicker, RoomStudio,
              StainDemo, BeforeAfter, CollectionGrid, FilterBar, ShortlistDrawer,
              ProjectCard, ReviewStrip, VisitBand, BookingWizard, WhatsAppFab, Footer
content/      site.ts (contact, hours, socials), categories.ts, fabrics.ts,
              rooms.ts (Studio scenes and layers), projects.ts, faqs.ts, services.ts
lib/          shortlist store, analytics events, whatsapp link builder, cms adapter
public/       logo, studio layers, posters, videos
```

### Settings (environment)

`NEXT_PUBLIC_SITE_URL`, `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `PROTECT_WARRANTY_YEARS` (empty = hide the warranty block), `GOOGLE_PLACES_API_KEY` (optional), `SANITY_*` (Phase 4). Secrets live in Netlify, never in the code.

## 11. SEO and local search

- Target terms: curtains in Aurangabad / Chhatrapati Sambhajinagar · curtain shop CIDCO · sofa cover Aurangabad · blinds Aurangabad · carpets and rugs Aurangabad · bedsheets Aurangabad · fabric protection coating Aurangabad · home furnishing store Jalna Road.
- Use both city names (Aurangabad and Chhatrapati Sambhajinagar), because people still search for both.
- `generateMetadata` on every page; Open Graph images per section.
- JSON-LD: `HomeGoodsStore` / `LocalBusiness` (name, address, geo, hours, phone, sameAs Instagram/Google), `Service` for Protect, `FAQPage` on FAQ and Protect.
- Google Business Profile: link it, use matching name/address/phone everywhere, and add the site URL to the profile (OQ-07).
- One buying-guide article per category in Phase 5 (how to measure curtains, sheer vs blackout, rug sizes per room).

## 12. Tracking events

| Event                                                     | Fires when                               |
| --------------------------------------------------------- | ---------------------------------------- |
| `generate_lead`                                           | Booking form saved (param: form type)    |
| `protect_booking`                                         | Protect booking saved                    |
| `trade_enquiry`                                           | Trade form saved                         |
| `whatsapp_click`                                          | Any WhatsApp link (param: page, context) |
| `phone_click`                                             | Any `tel:` link                          |
| `directions_click`                                        | Map / directions link                    |
| `studio_open`, `studio_swatch_change`, `studio_save_look` | Room Studio use                          |
| `stain_demo_complete`                                     | Visitor finishes the Protect demo        |
| `shortlist_add`, `shortlist_send`                         | Shortlist actions                        |

Meta Pixel: `Lead` on bookings, `Contact` on WhatsApp clicks. UTM values are stored with every lead.

## 13. Quality bars

- **Performance:** Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO) on Home, Studio, Protect, Book. The Studio loads its layer images lazily and stays under 1.5 MB on first view.
- **Accessibility:** WCAG 2.1 AA. Yellow/amber are never text on light backgrounds; headings on light are maroon (see DESIGN.md §3.4); every interactive also works by keyboard; the Studio and stain demo have text alternatives.
- **Devices:** designed for phones first (most traffic will come from Instagram), tested on mid-range Android over 4G.
- **Privacy:** consent before marketing pixels; lead data stored only in Omara's Google Sheet; a deletion contact in the privacy policy.

## 14. Risks

| Risk                                   | Mitigation                                                                                 |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| No real photography by Phase 2         | Book the showroom shoot in Phase 0; use clearly temporary AI placeholders only in previews |
| Warranty claim not documented          | Warranty block is switched off by default (R29)                                            |
| Using D'Decor's name for the history   | Say "formerly Sheetal Decor" only with Omara's written OK; never use D'Decor marks         |
| Leads not followed up (no salesperson) | Instant alert + daily digest from n8n; name one owner at Omara (OQ-08)                     |
| Room Studio too heavy on phones        | Layer images, not 3D; budget and test on a mid-range Android                               |
| Scope grows past the quote             | Phase gates with written sign-off; Phase 5 items are add-ons                               |

## 15. Open questions

See `memory/open-questions.md`. Items marked **blocking** must be answered before the phase they block.

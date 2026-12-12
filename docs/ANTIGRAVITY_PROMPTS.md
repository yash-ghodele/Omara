# Antigravity prompts: Omara website

Paste these into the Antigravity Agent Manager in order, one phase at a time. Use **Planning mode**. Approve the Implementation Plan before the agent writes code, and review the Walkthrough before moving on.

Setup first: open an empty folder as the workspace, then copy the whole `omara-website-kit` contents into its root (so `AGENTS.md`, `CLAUDE.md`, `PRD.md`, `DESIGN.md`, `PHASE_PLAN.md` and `memory/` sit at the top level). Antigravity loads `AGENTS.md` automatically.

---

## Prompt 1: kickoff + Phase 1 (Foundation)

```
You are the lead front-end engineer and design-minded developer building the brand identity website for Omara Home Furnishings, a premium home furnishings store and styling service on Jalna Road, CIDCO, Chhatrapati Sambhajinagar (Aurangabad), India. The Creative Unit (TCU) is the agency; Shubham is the project owner and approves every phase.

STEP 1: LOAD CONTEXT (no code yet)
Read these files completely, in this order: AGENTS.md, CLAUDE.md, memory/progress.md, memory/open-questions.md, PRD.md, DESIGN.md, PHASE_PLAN.md, memory/brand.md, memory/business.md, memory/content.md, memory/decisions.md.
Then reply with:
- a 10-line summary of the product, the audience and the signature interactive features (Room Studio, Protect stain demo, shortlist, booking wizard);
- every open question that blocks Phase 1 or Phase 2, and how you will handle it now (placeholder strategy);
- any contradiction or gap you found between the documents.

STEP 2: IMPLEMENTATION PLAN FOR PHASE 1 (FOUNDATION)
Produce an Implementation Plan artifact for Phase 1 exactly as defined in PHASE_PLAN.md. For every task, cite the PRD requirement IDs it covers. Include: folder structure, package list with versions, Tailwind v4 theme tokens copied from DESIGN.md §2, §3 and §11, the content/ type definitions, the routes to create, and how you will verify each "done when" item. Stop and wait for my approval.

STEP 3: BUILD (after approval)
- Next.js (latest stable, App Router), React 19, TypeScript strict, Tailwind CSS v4, ESLint, Prettier, Playwright.
- Fonts per DESIGN.md §12: Playfair Display Italic (next/font/google) and Lato 2.0 400/500/800/900 (next/font/local).
- Theme tokens only: no hex values inside components.
- Layout: Header (transparent over the hero, white with a hairline and teal wordmark after 80 px of scroll, "Book a visit" pill), full-screen teal MobileMenu, Footer (teal, address, hours, contact, socials, "Built by The Creative Unit"), WhatsAppFab (uses lib/whatsapp.ts waLink(context)), cookie/consent notice.
- lib/analytics.ts with track(event, params) limited to the event names in PRD §12; lib/whatsapp.ts; a reduced-motion hook; Motion utilities for the section reveal and the signature "drape reveal" (clip-path opening from the centre) per DESIGN.md §5; Lenis smooth scroll switched off with prefers-reduced-motion.
- Typed content/ files: site.ts, categories.ts, fabrics.ts, rooms.ts, projects.ts, faqs.ts, services.ts, types.ts. Use TODO(OQ-xx) placeholders for any fact that isn't confirmed in memory/business.md. Never invent phone numbers, address details, hours, prices, warranty years, names, reviews or project photos.
- Create every route in PRD §7 with a simple branded placeholder section, plus not-found, sitemap.ts and robots.ts.
- netlify.toml, .env.example with every variable in PRD §10 (no real secrets), README run instructions.

STEP 4: VERIFY
- npm run build, npm run lint and the Playwright smoke test (every route returns 200 and renders the header and footer) must pass.
- Open the dev server in the browser and capture screenshots of Home and one inner page at 390 px and 1440 px; test the mobile menu, keyboard focus rings (2 px teal with white offset) and reduced motion.
- Run Lighthouse on Home (mobile) and report the scores.

STEP 5: HAND OFF
- Walkthrough artifact: what was built, screenshots, the "done when" checklist from PHASE_PLAN.md Phase 1 with each item passed or explained, and the Lighthouse scores.
- Update memory/progress.md (done, next, blockers, every TODO(OQ-xx) placeholder with its file) and add new decisions to memory/decisions.md.
- Commit on branch phase-1-foundation with conventional commit messages. Don't push or deploy until I say so.

QUALITY BAR: this must feel like a quiet-luxury brand, not a template. Generous whitespace, Playfair Display italic headings in maroon with the gold gradient underline, rounded 16 px cards, gold used only as an accent (never as text on light backgrounds), and real attention to the mobile experience at 390 px.
```

---

## Prompt 2: Phase 2 (Core pages)

```
Phase 1 is approved. Re-read memory/progress.md, memory/open-questions.md and memory/decisions.md for updates, then plan Phase 2 (Core pages) from PHASE_PLAN.md as an Implementation Plan artifact citing PRD IDs. Wait for approval.

Build: Home (all 9 sections in DESIGN.md §9.1), Collections with the instant filter bar (category, room, colour family, fabric, style) and category pages with buying guides and FAQs, Story, Services, Visit, FAQ, Privacy, Terms. Add product cards, the shortlist (local storage, wrapped in try/catch), the shortlist drawer (right drawer on desktop, bottom sheet on mobile) and "Send shortlist on WhatsApp".
Copy comes from memory/content.md. Use the right rebrand variant for OQ-06 (if it's unanswered, use the "not shown" variant). Images: use the files in public/ if present; otherwise use neutral, clearly labelled placeholders (not stock photos, not AI images of fake customer homes) and list every placeholder in progress.md.
Verify at 390 px and 1440 px with browser screenshots of every page, check keyboard access and reduced motion, run Lighthouse on Home and one category page, then deliver the Walkthrough, update the memory files and commit on phase-2-core.
```

---

## Prompt 2.5: Design v2 re-skin (official brand guidelines), run before Phase 3

Before pasting: put the brand guidelines PDF in the repo as `docs/OMARA_Brand_Guidelines.pdf`, and the Lato 2.0 woff2 files (Regular, Medium, ExtraBold, Black) in `public/fonts/`.

```
Phases 1 and 2 are built and approved on the v1 design. Omara has now supplied its official brand guidelines, and DESIGN.md has been rewritten as v2 (v1 is archived in archive/DESIGN_v1.md). The new design system must replace the old one everywhere before Phase 3.

STEP 1: LOAD CONTEXT (no code yet)
Read: AGENTS.md, CLAUDE.md, DESIGN.md (v2, all sections, especially §0, §3, §4, §5, §8, §12, §13), memory/brand.md, memory/decisions.md (D-12 to D-18), memory/open-questions.md (OQ-02b, OQ-19, OQ-20, OQ-21), memory/content.md, memory/progress.md. Open docs/OMARA_Brand_Guidelines.pdf and look at every page.
Then reply with: every place in the current code that conflicts with v2 (tokens, fonts, radii, heading colours, components, copy), grouped by file, and your answers to the open questions you can't resolve (use the defaults in DESIGN.md §14).

STEP 2: IMPLEMENTATION PLAN
Write an Implementation Plan artifact that follows DESIGN.md §13 (steps 1–11) in order, names the files each step touches, and lists the screenshots you'll compare against the PDF. Wait for my approval.

STEP 3: BUILD on branch design-v2
- Replace the tokens and Tailwind theme with DESIGN.md §12 exactly, then remove every v1 token. Fonts per §12 (Lato local + Playfair italic).
- Add the utilities: .title-underline, .stripe-divider, .duotone, .semicircle-amber, .panel-feature.
- Restyle Header, MobileMenu, Footer, WhatsAppFab, buttons, chips, product cards, the shortlist drawer, review cards and form inputs per §8.
- Pages: apply the §9 deltas (Home: values strip, Protect feature panel, double-stripe story band, duotone closing CTA; Story: the guidelines' vision, mission, "We strive to" and values text from memory/content.md; Trade becomes "For professionals" with 4 audience segments).
- Logo: if no vector logo is in public/brand/, make a clean temporary SVG wordmark and logomark traced from the PDF, name them *-temp.svg, and list them in progress.md as waiting on OQ-02b.
- Copy: remove anything loud or promotional, at most one Hinglish line per page, brand name written OMARA.
- Contrast: yellow/amber never as text on light backgrounds; headings on light in maroon. Add axe checks to the Playwright suite.

STEP 4: VERIFY
- Search the code to confirm none of these remain: Cormorant, Manrope, #0F3D3E, #B8955A, ivory, linen, rounded-[2px].
- npm run build, lint, Playwright + axe all pass.
- Browser screenshots of every built page at 390 px and 1440 px, placed side by side with the matching guideline pages (colours, fonts, the underline, cards, stripe, duotone).
- Lighthouse on Home (mobile).

STEP 5: HAND OFF
Walkthrough artifact with the before/after screenshots, the §13 "done when" checklist, and Lighthouse scores. Update memory/progress.md and memory/decisions.md (route choice for /trade). Commit on design-v2; don't merge until I approve.
```

---

## Prompt 3: Phase 3 (Interactive features)

```
Phase 2 and the design v2 re-skin are approved. Re-read the memory files and DESIGN.md v2 (§9 has the v2 specs for the Room Studio and Protect), then plan Phase 3 (Interactive features) as an Implementation Plan artifact. Wait for approval.

1. Room Studio (/studio, PRD R20–R24, DESIGN.md §9.3): 4 scenes (living, bedroom, dining, kids) built from layered transparent images for curtains, sofa, rug and bedding. Swatch taps recolour or re-texture a layer using a luminance mask + multiply blend (Canvas 2D; PixiJS only if Canvas can't hit the target, and log that decision). Light toggle Morning/Evening/Night (sheers glow, blackout blocks). Save look → shortlist; Share → a 1080×1350 PNG with the room, chosen swatches and the Omara logo, plus "Created in Omara Room Studio"; Book this look → /book with the combination attached. Swatches are a labelled radio group (keyboard operable). Targets: swatch swap under 150 ms on a mid-range Android, first load under 1.5 MB, textures preloaded only for the active layer. If the real layer assets aren't in public/studio yet, build the engine with simple generated test layers and list the assets needed (sizes, format, layer names) in progress.md.
2. Home Studio teaser using the same engine.
3. Omara Protect page (/protect, R26–R32, DESIGN.md §9.4): a drag-the-cup stain demo (untreated half soaks, treated half beads and rolls off, then a wipe gesture clears it), with a button-based keyboard alternative and a before/after slider for reduced motion. How it works in 4 steps, FAQs, booking form. Render the warranty seal only when PROTECT_WARRANTY_YEARS is set; never hard-code a number.
4. Before/after slider component and project pages for /homes.
5. Wire the analytics events: studio_open, studio_swatch_change, studio_save_look, stain_demo_complete, shortlist_add, shortlist_send.
Verify performance and accessibility with browser tests and Lighthouse, record a short browser recording of the Studio and stain demo for the Walkthrough, update the memory files and commit on phase-3-interactive.
```

---

## Prompt 4: Phase 4 (Leads, SEO, CMS, launch)

```
Phase 3 is approved. Re-read the memory files, then plan Phase 4 as an Implementation Plan artifact. Wait for approval.

1. Booking wizard (/book, R37) in 5 steps per memory/content.md, with the shortlist and Studio look attached automatically; a Protect booking form and a trade form. React Hook Form + Zod on the client and again in Server Actions; honeypot; rate limit per IP; +91 mobile check.
2. The Server Action posts to N8N_WEBHOOK_URL with N8N_WEBHOOK_SECRET, including UTM values and the source page. The thank-you screen always offers "Continue on WhatsApp" with a prefilled message, so a webhook failure never loses the lead; log failures.
3. SEO: generateMetadata on every page, Open Graph images, JSON-LD (HomeGoodsStore/LocalBusiness, Service for Protect, FAQPage), sitemap and robots, both city names (Aurangabad and Chhatrapati Sambhajinagar) in metadata and copy where natural.
4. GA4, Meta Pixel (Lead, Contact) and Clarity, loaded only after consent.
5. If decision D-05 is confirmed in memory/decisions.md: a Sanity schema for fabrics, projects, FAQs and announcements behind lib/cms adapter, so components don't change. If not confirmed, skip it and note that.
6. Language toggle only if OQ-12 is answered yes.
7. Full QA: broken links, every form end-to-end against a test webhook, the 404 page, Lighthouse 90+ on Home, Studio, Protect and Book (mobile), and an accessibility pass.
Deliver the Walkthrough with scores and a launch checklist (domain, HTTPS, www redirect, Search Console, Google Business Profile link, env vars in Netlify). Update the memory files and commit on phase-4-launch. Don't deploy to production until I approve.
```

---

## Handy one-liners

- **Resume after a break:** `Re-read AGENTS.md, CLAUDE.md and every file in memory/. Tell me where we are, what's next and what's blocked, then wait.`
- **A fact was confirmed:** `OQ-05 answered: <answer>. Update memory/open-questions.md and memory/business.md, replace every TODO(OQ-05) in the code, and list the files you changed.`
- **Design polish pass:** `Do a design review of <page> against DESIGN.md at 390 px and 1440 px. List every mismatch (spacing, type scale, colour use, motion, contrast), fix them, and show before/after screenshots.`
- **End of session:** `Update memory/progress.md and memory/decisions.md for this session, commit, and summarise in 5 lines.`

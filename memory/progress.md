---
name: progress
description: Live build tracker for the Omara website. The agent updates it at the end of every session.
updated: 2026-12-12
---

# Progress

## Current phase

**Design v2 Re-skin (between Phase 2 and Phase 3)** — complete locally on branch `design-v2` (ready for Shubham's visual inspection and approval before Phase 3 or merging).

## Done

- 2026-12-12: PRD, design spec, phase plan and memory files drafted (TCU).
- 2026-12-12: Phase 1 Foundation completed on `phase-1-foundation` (`8ff4fca` after `docs/` consolidation).
- 2026-12-12: Phase 2 Core pages built on branch `phase-2-core`:
  - **Shortlist store & responsive drawer:** `lib/shortlist.ts` (`localStorage` wrapped in `try/catch` + `useSyncExternalStore`), `ShortlistContext.tsx`, `ShortlistDrawer.tsx` (desktop right drawer / mobile bottom sheet, `"Send shortlist on WhatsApp"` via `waLink(..., "shortlist")`, `"Attach to booking"`), plus header & mobile menu shortlist counter triggers.
  - **Home (`/`):** All 9 `DESIGN.md` §9.1 sections — Hero (`DrapeReveal`), Shop by room (4 room cards pre-linking to `/collections?room=...`), interactive `HomeStudioTeaser` (5-swatch radio group), Our range (6 category tiles: 3×2 desktop / horizontal snap-scroll mobile), Omara Protect band (`teal-900`, Hinglish line), Rebrand story (`OQ-06` "not shown" copy variant), Real homes & Google reviews placeholder strip, Instagram 6-post strip, and Visit showroom band.
  - **Collections & Category pages (`/collections`, `/collections/[slug]`):** Sticky instant `FilterBar` (category, room, colour family, fabric, style; `md:sticky` so `390 px` mobile scrolls freely), `ProductCard` (`4:5`, shortlist heart, `"Request swatches at home"`), `CollectionGrid` (`2 / 3 / 4` columns), and 6 category pages with buying-guide and FAQ accordions.
  - **Editorial & legal pages:** `/story` (`OQ-06` non-legacy timeline, values, gallery slots), `/services` (6 services with Phosphor Light icons + `"How it works"` accordions), `/visit` (map slot, hours/location table), `/faq` (5 grouped accordions), `/privacy` (DPDP Act 2023 structure), and `/terms` (custom tailoring + `PROTECT_WARRANTY_YEARS`-gated Protect terms).
  - **Verified:** `typecheck`, `lint` (0 errors, 0 warnings), `build`, **52/52** Playwright E2E tests (`1440 px` & `390 px`), `390 px`/`1440 px` screenshots across all Phase 2 pages, keyboard & reduced-motion checks, and mobile Lighthouse (`99` Perf / `96` A11y / `100` BP / `100` SEO on `/`; `100 / 100 / 100 / 100` on `/collections/curtains`).

- 2026-12-12: **Design v2 Re-skin completed on `design-v2`** (`DESIGN.md` §13 steps 1–11):
  - **Brand & Kit v2 sync:** Copied official PDF to `docs/OMARA_Brand_Guidelines.pdf`; synced `CLAUDE.md`, `docs/DESIGN.md`, `docs/PRD.md`, `docs/PHASE_PLAN.md`, `docs/ANTIGRAVITY_PROMPTS.md`, `docs/archive/DESIGN_v1.md`, and v2 `memory/` specs.
  - **Tokens, radii & self-hosted fonts:** Replaced v1 palette with official `#F8E203`, `#DE981C`, `#1B6163`, `#8E2623`, `#252422`, `#FFFFFF` + derived UI tints (`teal-700`, `teal-50`, `maroon-50`, `offwhite`, `sand`, `stone`) in `app/tokens.css`; updated radii (`16 px` cards, `40 px` panels, `12 px` inner media/inputs, `24 px` drawers, pill buttons); configured `Playfair Display Italic` + Latin-subsetted self-hosted Lato 2.0 (`400`, `500`, `800`, `900`, ~31 KB each in `public/fonts/`) in `app/fonts.ts`.
  - **Temporary traced vector logos (`TODO(OQ-02b)`):** Created `public/brand/logomark-temp.svg`, `wordmark-temp.svg`, `wordmark-white-temp.svg`, `primary-logo-temp.svg`, and `primary-logo-light-temp.svg`; wired into `components/BrandMark.tsx` across `Header`, `Footer`, `MobileMenu`, `ShortlistDrawer`, and `/story`.
  - **Signature devices & v2 sections:** Built `SectionTitle` (maroon italic + gold underline), `StripeDivider`, `ValueCard` (5 official brand value cards), `ProfessionalsPreview`, teal duotone Hero & Closing banner (`living.webp` / `bedroom.webp`), Studio teaser with `.semicircle-amber`, OMARA Protect `.panel-feature` (`rounded-t-[40px]`), and re-skinned all 20 routes (`/trade` labelled `"For professionals"` per `D-20`).
  - **Purge & verification:** Zero remaining v1 tokens (`Cormorant`, `Manrope`, `#0F3D3E`, `#B8955A`, `teal-900`, `gold-500`, `charcoal`, `rounded-[2px]`) or TSX hex literals; added `@axe-core/playwright` audit (`tests/a11y.spec.ts`); `typecheck`, `lint`, `build`, and **80/80** Playwright tests (`smoke`, `phase2`, `a11y` desktop + mobile Chromium) pass; mobile Lighthouse `/` scored **99 Performance / 100 Accessibility / 100 Best Practices / 100 SEO**.

## In progress

- Awaiting Shubham's visual inspection & merge approval for `design-v2`.

## Next

1. Review Design v2 Walkthrough (`walkthrough.md`) and `390 px` / `1440 px` screenshots alongside `docs/OMARA_Brand_Guidelines.pdf`.
2. Swap temporary SVG marks (`public/brand/*-temp.svg`) when official vector exports arrive (`OQ-02b`), and collect confirmed answers for `OQ-05`, `OQ-06`, `OQ-07`, `OQ-13`, `OQ-17`.
3. Once approved, merge `design-v2` and proceed to **Phase 3: Interactive features** (layered Canvas Room Studio + 1080×1350 export, OMARA Protect interactive stain demo, Real Homes slider).

## Blockers

- Showroom shoot & product photography (`OQ-13`, `OQ-17`) — neutral labelled `PlaceholderFrame` components are in place across Home, Collections, Story, and Visit until real files land in `public/`.
- Confirmed showroom address, hours, phone, WhatsApp number (`OQ-05`).
- Vector logo exports (`SVG/AI/PDF` — `OQ-02b`): temporary traced SVGs in `public/brand/*-temp.svg` are in use until official designer vectors arrive.
- Website budget/quote approval (`OQ-15`).

## Placeholders in the code (`TODO` list)

### Visual & media placeholders (`PlaceholderFrame`)

- **Home Hero showroom video loop (`TODO(OQ-17)`)** — `app/page.tsx` (`PlaceholderFrame` 3:2 dark surface)
- **Home Shop by room 4 room-set cards (`TODO(OQ-17)`)** — `app/page.tsx` + `content/site.ts` (`roomShowcases`)
- **Home Room Studio teaser preview panel (`Phase 3 asset pending`)** — `components/HomeStudioTeaser.tsx`
- **Home Our range 6 category photos (`TODO(OQ-13)`)** — `app/page.tsx` + `content/categories.ts`
- **Home Omara Protect stain-beading macro clip (`TODO(OQ-17)`)** — `app/page.tsx`
- **Home Rebrand story showroom portrait (`TODO(OQ-17)`)** — `app/page.tsx`
- **Home Real homes carousel & Google review strip (`TODO(OQ-10) / TODO(OQ-07)`)** — `app/page.tsx`
- **Home Instagram 6-slot strip (`TODO(OQ-07)`)** — `app/page.tsx`
- **Home & `/visit` Showroom Google Maps embed (`TODO(OQ-05)`)** — `app/page.tsx`, `app/visit/page.tsx`
- **Collections & Category 12 placeholder fabric cards (`TODO(OQ-13)`)** — `components/ProductCard.tsx`, `content/fabrics.ts`
- **Story founder/team portrait & 3 showroom gallery frames (`TODO(OQ-06) / TODO(OQ-17)`)** — `app/story/page.tsx`

### Data & copy placeholders (`TODO(OQ-xx)`)

- `TODO(OQ-02b)`: Temporary traced SVG logo lockups awaiting official vector exports from the brand designer — `public/brand/logomark-temp.svg`, `public/brand/wordmark-temp.svg`, `public/brand/wordmark-white-temp.svg`, `public/brand/primary-logo-temp.svg`, `public/brand/primary-logo-light-temp.svg`, `components/BrandMark.tsx` (legacy raster backup: `public/brand/omara-logo.png`)
- `TODO(OQ-03)`: Omara Protect warranty years (`PROTECT_WARRANTY_YEARS` unset, block hidden) — `.env.example`, `content/site.ts`, `content/faqs.ts`, `app/terms/page.tsx`
- `TODO(OQ-04)`: Omara Protect coating supplier, safety sheet, curing window — `content/faqs.ts`, `content/services.ts`
- `TODO(OQ-05)`: Full street address, landmark, parking, Google Maps link, opening hours, weekly off, phone (`tel:`), WhatsApp number (`NEXT_PUBLIC_WHATSAPP_NUMBER`), email — `.env.example`, `lib/whatsapp.ts`, `content/site.ts`, `components/WhatsAppFab.tsx`, `components/MobileMenu.tsx`, `components/ShortlistDrawer.tsx`, `app/visit/page.tsx`, `app/privacy/page.tsx`
- `TODO(OQ-06)`: `"Formerly Sheetal Decor"` gate (`showFormerBrand: false`), founding year & timeline origins, founder portrait — `content/site.ts`, `app/page.tsx`, `app/story/page.tsx`
- `TODO(OQ-07)`: Confirmed Instagram handle and Google Business Profile link — `content/site.ts`, `app/page.tsx`
- `TODO(OQ-08)`: Website lead owner and call-back SLA — `app/book/page.tsx`
- `TODO(OQ-09)`: Optional `"from ₹X"` price bands (`priceFrom?: number` omitted; `"Get a quote"` shown) — `content/types.ts`, `content/fabrics.ts`, `components/ProductCard.tsx`
- `TODO(OQ-10)`: Real-home project photography and consented customer quotes — `content/projects.ts`, `app/page.tsx`, `app/homes/page.tsx`, `app/homes/[slug]/page.tsx`
- `TODO(OQ-11)`: Home measurement fee/scope, city coverage, stitching/fitting turnaround, home swatch service — `content/categories.ts`, `content/faqs.ts`, `content/services.ts`, `app/services/page.tsx`, `app/terms/page.tsx`
- `TODO(OQ-13)`: Fabric/product SKUs and showroom photography — `content/categories.ts`, `content/fabrics.ts`, `components/ProductCard.tsx`
- `TODO(OQ-14)`: Trade programme terms — `app/trade/page.tsx`
- `TODO(OQ-16)`: Legal entity name, GSTIN, privacy policy sign-off — `content/site.ts`, `app/privacy/page.tsx`, `app/terms/page.tsx`

## AI-generated assets in use

Generated via Higgsfield (`gpt_image_2_6`) strictly for Room Studio base scenes and abstract fabric textures (`CLAUDE.md` rule 4; all tagged `aiGenerated: true` in `content/rooms.ts`):

- `public/studio/scenes/living.webp` — Living room Studio base scene (`components/HomeStudioTeaser.tsx`, `app/studio/page.tsx`, `content/rooms.ts`)
- `public/studio/scenes/bedroom.webp` — Bedroom Studio base scene (`app/studio/page.tsx`, `content/rooms.ts`)
- `public/studio/scenes/dining.webp` — Dining Studio base scene (`app/studio/page.tsx`, `content/rooms.ts`)
- `public/studio/scenes/kids.webp` — Kids' room Studio base scene (`app/studio/page.tsx`, `content/rooms.ts`)
- `public/studio/textures/sheer.webp` — Sheer ivory linen texture (`components/HomeStudioTeaser.tsx`, `app/studio/page.tsx`, `content/rooms.ts`)
- `public/studio/textures/blackout.webp` — Deep teal blackout texture (`components/HomeStudioTeaser.tsx`, `app/studio/page.tsx`, `content/rooms.ts`)
- `public/studio/textures/velvet.webp` — Charcoal-taupe velvet texture (`app/studio/page.tsx`, `content/rooms.ts`)
- `public/studio/textures/linen.webp` — Natural warm oat linen texture (`components/HomeStudioTeaser.tsx`, `app/studio/page.tsx`, `content/rooms.ts`)
- `public/studio/textures/cotton.webp` — Combed ivory cotton percale texture (`components/HomeStudioTeaser.tsx`, `app/studio/page.tsx`, `content/rooms.ts`)
- `public/studio/textures/silk-blend.webp` — Antique gold silk-blend texture (`components/HomeStudioTeaser.tsx`, `app/studio/page.tsx`, `content/rooms.ts`)

## Session log

| Date       | Session summary                                                                                                                                                                           | By                    |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| 2026-12-12 | Planning kit created                                                                                                                                                                      | Claude (with Shubham) |
| 2026-12-12 | Phase 1 Foundation built, verified (46/46 Playwright tests, Lighthouse 100/100/100/100), OG logo integrated                                                                               | Antigravity           |
| 2026-12-12 | Phase 2 Core pages built & verified (52/52 Playwright tests, 390/1440 screenshots, Lighthouse 99–100 across Home/Category)                                                                | Antigravity           |
| 2026-12-12 | Design v2 Re-skin (`design-v2`): synced brand guidelines PDF/Kit v2, migrated palette/Lato 2.0/Playfair/radii/logos, passed 80/80 Playwright+axe tests & 99/100/100/100 mobile Lighthouse | Antigravity           |
| 2026-12-12 | Design v2 Re-skin (`design-v2`): synced brand guidelines PDF/Kit v2, migrated palette/Lato 2.0/Playfair/radii/logos, passed 80/80 Playwright+axe tests & 99/100/100/100 mobile Lighthouse | Antigravity           |

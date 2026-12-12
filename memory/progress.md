---
name: progress
description: Live build tracker for the Omara website. The agent updates it at the end of every session.
updated: 2026-12-12
---

# Progress

## Current phase

**Phase 1: Foundation** — complete locally on branch `phase-1-foundation` (awaiting Shubham's sign-off and push approval for Netlify deploy preview before Phase 2).

## Done

- 2026-12-12: PRD, design spec, phase plan and memory files drafted (TCU).
- 2026-12-12: Restructured workspace root (`memory/` moved to root; duplicate `Omara Website Kit/`, root `open-questions.md`, and loose root `Omara logo.png` cleaned up).
- 2026-12-12: Phase 1 Foundation built on branch `phase-1-foundation`:
  - Next.js `16.5.1` (App Router), React `19.3.1`, TypeScript strict, Tailwind CSS v4 (`app/tokens.css` & `app/globals.css`), ESLint, Prettier, Playwright (`1.66.0`).
  - `next/font/google` (`Cormorant Garamond` 500/500 italic + `Manrope` 400/500/600).
  - Global layout shell: `Header` (transparent over hero, ivory + gold hairline after 80 px scroll), full-screen `MobileMenu`, `Footer`, `WhatsAppFab` (`lib/whatsapp.ts`), `CookieNotice` + `ConsentContext`, `BrandMark` using the official Omara logo (`public/brand/omara-logo.png`, plus `app/icon.png`).
  - Motion & utilities: `MotionProvider` (Lenis disabled under reduced motion), `Reveal`, `DrapeReveal`, `lib/useReducedMotion.ts`, `lib/analytics.ts`, `lib/whatsapp.ts`.
  - Typed `content/` files (`types.ts`, `site.ts`, `categories.ts`, `fabrics.ts`, `rooms.ts`, `projects.ts`, `faqs.ts`, `services.ts`).
  - All 15 site-map routes (`PRD.md` §7) + `not-found.tsx`, `sitemap.ts`, `robots.ts`, `netlify.toml`, `.env.example`, `README.md`.
  - Verified: `typecheck`, `lint`, `build`, 46/46 Playwright E2E smoke tests (`1440 px` & `390 px`), keyboard focus rings, reduced motion, and mobile Lighthouse (`100` Perf / `100` A11y / `100` BP / `100` SEO, `0.8 s` LCP).

## In progress

- Awaiting Shubham's review of the Phase 1 Walkthrough and permission to push `phase-1-foundation` for Netlify preview.

## Next

1. Review Phase 1 Walkthrough and approve pushing `phase-1-foundation` / Netlify deploy preview.
2. Collect blocking Phase 0/2 answers (`OQ-02` vector/palette lock, `OQ-05`, `OQ-13`, `OQ-15`, `OQ-17`).
3. Kick off Phase 2 (Core pages) once Phase 1 is approved.

## Blockers

- Vector logo files & palette lock confirmation (`OQ-02` — PNG logo integrated; SVG/AI & colour lock pending).
- Showroom contact details, address pin, hours, phone, WhatsApp number (`OQ-05` — blocks Phase 2).
- Product/fabric SKU list & showroom photography (`OQ-13` & `OQ-17` — blocks Phase 2).
- Website budget/quote approval (`OQ-15` — blocks Phase 0 sign-off).

## Placeholders in the code (`TODO` list)

- `TODO(OQ-02)`: Vector SVG logo and final palette lock — `public/brand/omara-logo.png`, `components/BrandMark.tsx`, `app/tokens.css`
- `TODO(OQ-03)`: Omara Protect warranty years (`PROTECT_WARRANTY_YEARS` env unset, block hidden) — `.env.example`, `content/site.ts`, `content/faqs.ts`, `app/terms/page.tsx`
- `TODO(OQ-04)`: Omara Protect coating supplier, safety sheet, curing window — `content/faqs.ts`, `content/services.ts`
- `TODO(OQ-05)`: Full street address, landmark, parking, Google Maps link, opening hours, weekly off, phone (`tel:`), WhatsApp number (`NEXT_PUBLIC_WHATSAPP_NUMBER`), email — `.env.example`, `lib/whatsapp.ts`, `content/site.ts`, `components/WhatsAppFab.tsx`, `components/MobileMenu.tsx`, `app/visit/page.tsx`, `app/privacy/page.tsx`
- `TODO(OQ-06)`: `"Formerly Sheetal Decor"` gate (`showFormerBrand: false`), founding timeline, founder portrait — `content/site.ts`, `app/story/page.tsx`
- `TODO(OQ-07)`: Confirmed Instagram handle (`@omara_homefurnishings` vs `@omara_furnishings`) and Google Business Profile link — `content/site.ts`
- `TODO(OQ-08)`: Website lead owner and call-back SLA — `app/book/page.tsx`
- `TODO(OQ-09)`: Optional `"from ₹X"` price bands (`priceFrom?: number` omitted) — `content/types.ts`, `content/fabrics.ts`
- `TODO(OQ-10)`: Real-home project photography and consented customer quotes — `content/projects.ts`, `app/homes/page.tsx`, `app/homes/[slug]/page.tsx`
- `TODO(OQ-11)`: Home measurement fee/scope, city coverage, stitching/fitting turnaround, home swatch service — `content/categories.ts`, `content/faqs.ts`, `content/services.ts`, `app/services/page.tsx`
- `TODO(OQ-13)`: Fabric/product SKUs and showroom photography — `content/categories.ts`, `content/fabrics.ts`, `app/collections/page.tsx`
- `TODO(OQ-14)`: Trade programme terms — `app/trade/page.tsx`
- `TODO(OQ-16)`: Legal entity name, GSTIN, privacy policy sign-off — `content/site.ts`, `app/privacy/page.tsx`, `app/terms/page.tsx`

## AI-generated assets in use

_None in Phase 1. (`content/rooms.ts` flags `aiGenerated: true` for future Phase 3 Studio scenes once assets are added.)_

## Session log

| Date       | Session summary                                                                                             | By                    |
| ---------- | ----------------------------------------------------------------------------------------------------------- | --------------------- |
| 2026-12-12 | Planning kit created                                                                                        | Claude (with Shubham) |
| 2026-12-12 | Phase 1 Foundation built, verified (46/46 Playwright tests, Lighthouse 100/100/100/100), OG logo integrated | Antigravity           |

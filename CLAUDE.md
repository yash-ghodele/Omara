# CLAUDE.md: Omara website project memory

You are building the brand identity website for **Omara Home Furnishings** (Chhatrapati Sambhajinagar, India) for The Creative Unit (TCU). Read this file first in every session.

## Read order

1. `memory/progress.md`: where the build stands and what's next
2. `memory/open-questions.md`: facts that are still missing (never invent them)
3. `docs/PRD.md`: what to build and why
4. `docs/DESIGN.md`: how it looks and moves
5. `docs/PHASE_PLAN.md`: the current phase's tasks and its "done when"
6. `memory/brand.md`, `memory/business.md`, `memory/content.md`: as needed for the task
7. `memory/decisions.md`: before changing anything already decided

## Stack (do not swap without logging a decision)

Next.js (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion for React · Lenis · React Hook Form + Zod · Server Actions → n8n webhook → Google Sheet · GA4 + Meta Pixel + Clarity · Netlify · Sanity (Phase 4, optional).

## Commands

```bash
npm run dev        # local dev
npm run build      # production build (must pass before any PR)
npm run lint       # ESLint
npm run test:e2e   # Playwright smoke tests
```

## Hard rules

1. **Never invent facts.** Phone numbers, address details, hours, prices, warranty years, founder names, review text and customer names come only from `memory/business.md` or the answered list in `memory/open-questions.md`. If one is missing, use a clearly marked `TODO(OQ-xx)` placeholder and list it in `progress.md`.
2. **Warranty:** render the Protect warranty block only when `PROTECT_WARRANTY_YEARS` is set. Never hard-code "1 year" or "3 years".
3. **No D'Decor branding.** Never use D'Decor's name, logo or images. "Formerly Sheetal Decor" appears only if OQ-06 is answered yes.
4. **No fake proof.** No invented reviews, testimonials, project photos or customer quotes. AI images are allowed only for Room Studio base scenes and abstract textures, and are recorded in `content/` with `aiGenerated: true`.
5. **Tokens only.** Colours, fonts, radii and easing come from the Tailwind theme / `tokens.css`. No hex values in components.
6. **Content lives in `content/`** (later the CMS adapter), never hard-coded inside components.
7. **Mobile first, reduced motion always.** Every animation needs a `prefers-reduced-motion` version. Yellow and amber are never text on light backgrounds (headings on light are maroon); follow the contrast table in DESIGN.md §3.4. The brand guidelines summary is in memory/brand.md and wins over any older note.
8. **No discount or offer language** on brand pages unless Shubham asks for it in writing.
9. **Secrets** only in environment variables / Netlify; never commit `.env`.
10. Hinglish lines are written in Roman script, short and natural (see `memory/content.md`); don't machine-translate English copy into Hinglish.

## Conventions

- Components: `PascalCase.tsx` in `components/`, one component per file, server components by default; add `"use client"` only for interactives.
- Data types in `content/types.ts`; every content file exports typed arrays.
- Analytics through `lib/analytics.ts` (`track(event, params)`) using the event names in `PRD.md` §12, nothing else.
- WhatsApp links through `lib/whatsapp.ts` (`waLink(context)`), which adds the page context to the prefilled text.
- Commit messages: `feat:`, `fix:`, `content:`, `chore:`, `docs:`.
- Branch per phase: `phase-1-foundation`, `phase-2-core`, etc.; open a PR so Netlify builds a preview.

## Definition of done (every task)

- Builds, lints and the smoke test passes.
- Checked at 390 px and 1440 px widths.
- Keyboard and reduced motion work.
- No new hard-coded facts; any placeholders listed in `progress.md`.

## At the end of every session

1. Update `memory/progress.md` (done, in progress, next, blockers).
2. Add any decision to `memory/decisions.md` (date, decision, reason).
3. If you learned a confirmed fact about Omara, add it to `memory/business.md` and close the matching item in `open-questions.md`.

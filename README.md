# Omara Home Furnishings — Brand Identity Website

Brand identity website for **Omara Home Furnishings** (Jalna Road, CIDCO, Chhatrapati Sambhajinagar / Aurangabad, India), built by **The Creative Unit (TCU)**.

## Stack

- Next.js (App Router, TypeScript strict) · React 19 · Tailwind CSS v4
- Motion for React · Lenis smooth scroll (`prefers-reduced-motion` aware)
- `@phosphor-icons/react` (Light stroke, per `DESIGN.md` §7)
- Playwright (end-to-end smoke suite) · ESLint · Prettier

## Local setup

1. Copy `.env.example` to `.env.local` and fill in confirmed values only (leave `PROTECT_WARRANTY_YEARS` empty until written terms exist under `OQ-03`):

   ```bash
   cp .env.example .env.local
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Quality & verification scripts

```bash
npm run typecheck    # TypeScript strict check
npm run lint         # ESLint
npm run format:check # Prettier formatting check
npm run build        # Production build (required before any PR)
npm run test:e2e     # Playwright smoke tests across all site-map routes
```

## Project rules & memory

- Read `CLAUDE.md`, `AGENTS.md`, and `docs/` (`PRD.md`, `DESIGN.md`, `PHASE_PLAN.md`) before making changes.
- Live progress, open questions (`OQ-01`–`OQ-18`), confirmed business facts, copy bank, and architectural decisions live in `memory/`.
- Never invent business facts or commit `.env` files. Missing facts use `TODO(OQ-xx)` placeholders tracked in `memory/progress.md`.

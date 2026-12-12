# Omara Home Furnishings: brand identity website kit

Planning kit for building Omara's dynamic, interactive brand website.
Prepared by The Creative Unit (TCU), Chhatrapati Sambhajinagar · December 2026.

## What's in this folder

| File                       | What it is                                                                                                        | Who reads it              |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `PRD.md`                   | Product requirements: goals, audience, site map, features, tech, SEO, tracking                                    | Shubham, Omara, developer |
| `DESIGN.md`                | **v2**: design system from the official OMARA brand guidelines, page specs, and the Phase 1–2 migration checklist | Designer, developer       |
| `archive/DESIGN_v1.md`     | The original proposed design (superseded; kept for reference)                                                     | —                         |
| `PHASE_PLAN.md`            | Build phases, tasks, acceptance criteria, timeline                                                                | Shubham, developer        |
| `CLAUDE.md`                | Root memory file for a coding agent (Claude Code etc.): rules, stack, read order                                  | Coding agent              |
| `AGENTS.md`                | Loaded automatically by Antigravity; pulls in `CLAUDE.md` and adds Antigravity notes                              | Antigravity agent         |
| `ANTIGRAVITY_PROMPTS.md`   | Ready-to-paste prompts for Antigravity, one per phase                                                             | Shubham                   |
| `memory/brand.md`          | Brand identity: positioning, palette, type, voice, imagery                                                        | Agent, designer           |
| `memory/business.md`       | Facts about Omara: products, services, location, history, competitors                                             | Agent, copywriter         |
| `memory/content.md`        | Copy bank: headlines, section copy, CTAs, Hinglish lines, FAQs                                                    | Agent, copywriter         |
| `memory/decisions.md`      | Decision log: what was decided, when, and why                                                                     | Everyone                  |
| `memory/open-questions.md` | Facts still missing; nothing marked "unconfirmed" goes live without an answer                                     | Shubham, Omara            |
| `memory/progress.md`       | Phase tracker the agent updates every session                                                                     | Agent, Shubham            |

## How to use it

1. Answer the open questions with Omara first (`memory/open-questions.md`). Phase 0 can't close without them.
2. Put the folder at the root of the new repository. The coding agent reads `CLAUDE.md` first, and it points to everything else.
3. After each work session the agent updates `memory/progress.md` and adds any new decisions to `memory/decisions.md`.

## Status

- Design is now **v2**, based on the official OMARA Brand Guidelines (palette, Playfair Display Italic + Lato, logo versions, tone). Phases 1–2 were built on v1; re-skin them with `DESIGN.md` §13 / Prompt 2.5 before Phase 3.
- The website is **not part of** the current 3-month social media agreement (10 Oct 2026 – 10 Jan 2027). It needs its own quote under the agreement's additional services clause.

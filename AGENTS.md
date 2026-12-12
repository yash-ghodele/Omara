# AGENTS.md (read automatically by Antigravity)

This project's full agent rules live in CLAUDE.md. Follow them exactly; they apply to every agent and tool, not only Claude.

@CLAUDE.md

## Antigravity-specific notes

- Work in **Planning mode**. Before writing code for any phase, produce an Implementation Plan artifact that maps every task to the matching `docs/PHASE_PLAN.md` item and PRD requirement ID (R1, R2, ...), then wait for approval.
- Keep a Task List artifact in sync with `memory/progress.md`.
- After each phase, use the browser to open the local dev server and capture screenshots at 390 px and 1440 px widths for every page touched. Put them in a Walkthrough artifact with the phase's "done when" checklist ticked or explained.
- Never run destructive terminal commands (deleting folders outside `node_modules`/`.next`, force-pushing, rewriting git history) without asking first.
- Don't install packages that aren't in the stack in `CLAUDE.md` without logging a decision in `memory/decisions.md` and asking first.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

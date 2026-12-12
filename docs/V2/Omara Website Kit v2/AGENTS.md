# AGENTS.md (read automatically by Antigravity)

This project's full agent rules live in CLAUDE.md. Follow them exactly; they apply to every agent and tool, not only Claude.

@CLAUDE.md

## Antigravity-specific notes

- Work in **Planning mode**. Before writing code for any phase, produce an Implementation Plan artifact that maps every task to the matching `PHASE_PLAN.md` item and PRD requirement ID (R1, R2, ...), then wait for approval.
- Keep a Task List artifact in sync with `memory/progress.md`.
- After each phase, use the browser to open the local dev server and capture screenshots at 390 px and 1440 px widths for every page touched. Put them in a Walkthrough artifact with the phase's "done when" checklist ticked or explained.
- Never run destructive terminal commands (deleting folders outside `node_modules`/`.next`, force-pushing, rewriting git history) without asking first.
- Don't install packages that aren't in the stack in `CLAUDE.md` without logging a decision in `memory/decisions.md` and asking first.

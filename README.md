# Website project template

One template for all three cases — **redesign**, **new build from a reference site**, and **from scratch**. The cases only differ in Phase 1; everything downstream is identical.

## Starting a new project

The order is always: **recon/discovery → site-setup → site-resume**. The brief must exist before site-setup runs — it's what site-setup reads to make its decisions.

1. Copy this whole folder and rename it to the project name (or run `/new-site <name>` from the parent folder).
2. **Phase 1** — create the brief: `/recon <url>` if a site exists (client's own or a reference), `/discovery` if from scratch. Result: `website-brief.md` + screenshots in `reference/`.
3. `/clear`, then **Phase 2** — `/site-setup`: Claude asks 3 questions, records your answers in `DECISIONS.md`, scaffolds the project, starts building.
4. Every later session, **Phase 3** — `/site-resume`. `/clear` whenever a phase or work chunk is done.

## What's in here

- `prompts.md` — all prompts in full, with `[brackets]` for the parts you fill in. Reference copy for the slash commands.
- `BRIEF_TEMPLATE.md` — the brief schema Claude fills into `website-brief.md`. Never edited directly.
- `CLAUDE.md`, `STATUS.md`, `DECISIONS.md` — skeletons, filled during Phase 2.
- `reference/` — screenshots saved during recon, so later sessions never re-browse the live site.

## Slash commands (installed in ~/.claude/commands)

- `/recon <url>` — Phase 1A: teardown of an existing/reference site
- `/discovery <one line about the business>` — Phase 1B: from-scratch interview
- `/site-setup` — Phase 2: questions → decisions → scaffold → first build
- `/site-resume` — Phase 3: continue from STATUS.md
- `/new-site <name>` — copy this template into a new project folder

If you forget what a command does, `prompts.md` has the same prompts in full. If you ever move this template folder, update the path inside `~/.claude/commands/new-site.md`.

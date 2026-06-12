# Website project prompts

Anything in `[brackets]` gets replaced by you before sending. Run phases in
order, `/clear` between them. Slash-command shortcuts: `/recon`,
`/discovery`, `/site-setup`, `/site-resume` — they mirror these prompts;
this file is the reference copy in case you forget what a command does.

- Existing or reference site → **Phase 1A**
- From scratch, no site to look at → **Phase 1B**
- Both produce the same `website-brief.md`, so Phase 2 onward is identical.

---

## Phase 1A — Recon (existing or reference site) · /recon

```text
Site: [URL]
Context: [keep one, delete the other]
A) This is the client's current site — we are redesigning it.
B) This is a reference site — we're building a NEW site for a different
   business: [one line about that business].

Act as a senior UX/UI designer doing a structured teardown. Visit every
page reachable from the nav and footer. Prefer reading page text for
structure and copy; take screenshots only for design-defining views, and
save 4–6 of them (hero, nav, one content section, footer, one distinctive
component, mobile view) into ./reference/.

Write findings into website-brief.md AS YOU GO, not at the end, using the
structure in BRIEF_TEMPLATE.md.

Rules: facts and critique only — no redesign proposals, no tech stack
talk, that comes later. Be specific enough (real hex codes, real copy)
that we never need to visit this site again. If something is missing on
the site, say so — don't invent it. In section 7: for context A be
ruthless, it drives the redesign; for context B focus on what's worth
borrowing. When done, reply with only: pages visited, anything you
couldn't access, and your 3 strongest observations.
```

---

## Phase 1B — Discovery (from scratch) · /discovery

```text
We're building a website from scratch for: [one line — trade, location,
language of the site]. There is no existing site. Interview me, then
write website-brief.md using the structure in BRIEF_TEMPLATE.md.

Step 1 — interview me in batches of max 5 questions. Cover: services and
what makes the business different; audience and the ONE action a visitor
should take; content that already exists (photos, logo, copy, reviews,
certifications) and links to any existing online presence (Google
Business profile, Facebook/Instagram page); competitor or inspiration
sites; brand feel in 3 adjectives. Write confirmed answers into the
brief as we go. Stop when you can fill every section without guessing —
usually 2 rounds.

Step 2 — if I gave URLs, visit them briefly, text first. Mine the
business's own profiles (Google Business, Facebook, Instagram) for
section 4: services, photos available, contact details, opening hours,
and real review quotes worth using as social proof — the customers' own
wording is headline material. Use inspiration or competitor sites only
to inform sections 5–7. Max 2–3 screenshots into ./reference/ total.

Step 3 — finish website-brief.md. Anything still unknown goes into
section 8 as a question list for the client, never a guess. Reply with
only: the 3 decisions that most shape the design, and the section-8
client questions.
```

---

## Phase 2 — Decisions & scaffold · /site-setup

```text
All context is in website-brief.md — read it fully first (glance at
./reference/ screenshots if design questions come up).

Step 1: Ask me exactly 3 questions — only ones whose answers would change
your architecture or design decisions. After I answer, record my answers
in DECISIONS.md before writing any code, so they survive across sessions.

Then set up the project:

1. Tech stack — recommend ONE of: plain HTML/CSS/JS, Astro, Next.js, in
   max 3 sentences, then proceed with it. Priorities in order: looks
   great, zero-config deploy to GitHub Pages or Vercel, content editable
   later by a non-developer.
2. Folder structure for a small marketing site. All editable copy lives
   in content/ as markdown or simple data files — fixing a typo must
   never require touching layout code.
3. Fill in the skeleton files (CLAUDE.md, STATUS.md, DECISIONS.md).
   CLAUDE.md stays under 50 lines: project map, stack, dev/build/deploy
   commands, "read STATUS.md first". Link to the brief, don't repeat it.
4. README.md only in folders where a decision needs recording (design
   tokens, brand voice, component conventions).
5. Start building for real: design tokens, base layout, homepage hero.
   We don't need to finish today. Update STATUS.md before we stop.
```

---

## Phase 3 — Build sessions · /site-resume

```text
Read CLAUDE.md, STATUS.md, and DECISIONS.md, then continue with the next
item in STATUS.md [or: today work on X]. Only read the brief sections
relevant to this task; use ./reference/ screenshots instead of visiting
the live site. Before we finish, update STATUS.md.
```

---

## Token habits

- `/clear` between phases — the files survive, the chatter shouldn't.
- Many short sessions beat one long one; STATUS.md makes resuming cheap.
- Never re-browse the live site after Phase 1 — the brief and
  `reference/` screenshots are the source of truth.
- Every line of CLAUDE.md is paid on every session start — keep it lean.

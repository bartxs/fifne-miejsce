# Decisions

<!-- Claude: record the user's answers to setup questions and any choice
that would be expensive to reverse. One line each. Never re-ask something
answered here. -->

- 2026-06-12 — **Stack: Astro (static output)** — looks great with zero JS by default, deploys zero-config to GitHub Pages, content lives in markdown/data files a non-dev can edit. Best fit for all three brief priorities.
- 2026-06-12 — **Deploy: GitHub Pages** — free, lives with the repo. Note: project pages need `base`/`site` set in astro.config to match the repo name before launch (placeholder in place; update when repo/domain is known).
- 2026-06-12 — **Content editing: markdown + data files now (no CMS)** — all copy in `content/`; prices in a single data file. Edit directly or via GitHub web UI. A visual CMS (Sveltia/Decap) can be added later without rework.
- 2026-06-12 — **Hero: full-bleed photo + blush overlay** — large editorial photo under a soft blush wash; script logo + big "Zadzwoń" CTA on top. Photography does the work; matches the editorial-glam brief.
- 2026-06-12 — **Palette: blush primary, blue-grey secondary, pink heart accent, gold micro-detail** (per brief §5) — honours existing logo, keeps warm/glam over clinical.
- 2026-06-12 — **One-page site with anchor nav + sticky phone CTA** — phone-first solo salon; the whole site funnels to tel:+48793476702. Copy kept locale-ready for a later EN switch; EN is post-launch.

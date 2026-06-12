# Status — updated 2026-06-12

## Done
- Phase 1 discovery → **website-brief.md** (full cennik, contact, hours,
  5 real reviews, design language, site map). 17 client photos in `./reference/`.
- Phase 2 setup: 3 decisions captured in **DECISIONS.md**
  (Astro · GitHub Pages · markdown/data editing · full-bleed photo hero).
- **Scaffolded Astro project that builds cleanly** (`npm run build` ✓, 1 page,
  photos auto-optimized to WebP).
  - Content layer: `content/site.json`, `cennik.json`, `opinie.json`,
    `galeria.json`, `omnie.md` — all copy/prices editable without touching code.
  - Design system: `src/styles/tokens.css` + `global.css` (+ README). Fonts:
    Saira Condensed / Caveat / Inter.
  - Built sections: Nav (sticky, anchor links), full-bleed photo **Hero**,
    **Cennik** (3 grouped cards + add-ons), **O mnie**, **Galeria** (12-photo
    lazy grid), **Opinie** (5 reviews), **Kontakt** (Google map + details),
    sticky mobile **call bar**, Footer. Every section funnels to the phone CTA.
  - `.github/workflows/deploy.yml` ready for GitHub Pages.

## Deployed
- **Live:** https://bartxs.github.io/fifne-miejsce/ (GitHub Pages).
- Repo: https://github.com/bartxs/fifne-miejsce (public). Owner: `bartxs`.
- Auto-deploys on every push to `main` via `.github/workflows/deploy.yml`.
- `astro.config.mjs` set for the project page: `site: bartxs.github.io`,
  `base: /fifne-miejsce`. If a custom domain is added later, reset base to `/`.
- Shared with Magda for first-look feedback (2026-06-12).

## In progress / next
- **Visual review in browser** — run `npm run dev` and eyeball on mobile +
  desktop. First real design pass: tune hero overlay/contrast, spacing rhythm,
  card polish. (Build is green but hasn't been seen rendered yet.)
- Pick a couple of standout macros for the hero/gallery order; some photos carry
  a Fifne watermark or faint IG/Indigo overlay — crop/curate `galeria.json`.
- Consider a real script-logo lockup (currently text + ♥); `reference/logo.png`
  exists if we want to place the actual logo image in the nav/hero.

## Blocked / waiting on Magda
- Final sign-off on draft "O mnie" copy (in `content/omnie.md`).
- Certificate list (deferred — can add later for credibility).

## Before launch
- Set `base`/`site` in `astro.config.mjs` once repo name / domain is known
  (currently placeholder; needed only for a project page). See DECISIONS.md.
- Confirm Google Maps embed shows the right pin for ul. Nowina 12.

<!-- Claude: update this file at the end of every session — it is the
resume point for the next one. -->

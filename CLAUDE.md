# Fifne Miejsce — one-page site for a solo beauty salon (manicure/pedicure, lashes & brows, permanent make-up), Poznań

Read STATUS.md first, every session. Decisions live in DECISIONS.md.
Full context: website-brief.md — read only the sections you need.
Never re-browse the live site; use ./reference/ screenshots instead.

The whole site is a funnel to one action: **call/SMS 793 476 702**. Keep the
CTA unmissable everywhere. Polish copy; keep it locale-ready for later EN.

## Map
- content/ — ALL editable copy. `site.json` (contact, hours, CTA),
  `cennik.json` (prices), `opinie.json` (reviews), `galeria.json` (photo list),
  `omnie.md` (about copy). Fixing a typo or price never touches layout code.
- src/components/ — one .astro per section (Hero, Cennik, OMnie, Galeria,
  Opinie, Kontakt) + Nav, CallButton, MobileCallBar, Footer.
- src/layouts/Base.astro — <head>, fonts, scroll-reveal script.
- src/styles/ — tokens.css (design tokens) + global.css. See its README.
- src/assets/photos/ — optimized via astro:assets; referenced by filename
  through src/lib/photos.ts. Originals stay in reference/.

## Stack & commands
- Stack: **Astro** (static output), zero runtime JS by default.
- Dev: `npm run dev` · Build: `npm run build` · Preview: `npm run preview`
- Deploy: **GitHub Pages** via `.github/workflows/deploy.yml` (push to `main`).
  Project page? Set `base`/`site` in astro.config.mjs first (see DECISIONS.md).

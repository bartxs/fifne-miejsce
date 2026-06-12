# Design tokens & styling conventions

**Single source of truth:** [tokens.css](tokens.css). Colour, type, spacing,
radius, shadow and motion are all CSS custom properties. Never hard-code a hex
value or pixel font-size in a component — reference a token. To restyle the
whole site, change tokens here.

## Palette (brief §5 / DECISIONS.md)
Blush is **primary**, blue-grey a cool **secondary/neutral**, the heart pink is
the **accent and the CTA colour**, gold is a **micro-detail** only (hairlines,
small marks — never large fills). Charcoal `#33302F` is the only text colour.

| Token | Use |
|-------|-----|
| `--c-blush` / `--c-blush-mist` | primary brand fill / page background |
| `--c-bluegrey` | cool neutral, dividers, captions |
| `--c-pink` → `--c-pink-deep` | **CTA** background + hover (the call button) |
| `--c-gold` | fine glam detailing only |
| `--c-charcoal` | text |

Prefer the **semantic** tokens (`--color-bg`, `--color-text`, `--color-cta`…)
in components over raw brand tokens, so roles can be retuned in one place.

## Type
- Headings: `--font-heading` (**Saira Condensed**, heavy condensed sans — echoes
  the salon's "CENNIK" lettering).
- Script accents / the name: `--font-script` (**Caveat**, echoes the logo).
- Body: `--font-body` (**Inter**).
Fonts are loaded once in `src/layouts/Base.astro`.

## Patterns
- `.container` / `.section` for layout rhythm; `.section-y` controls vertical air.
- `.btn-call` is the booking CTA — keep it visually dominant everywhere.
- `.reveal` opt-in class gives a subtle scroll fade; respects
  `prefers-reduced-motion`.
- Component-specific CSS lives in each `.astro` file's `<style>` block (scoped),
  not here. Only truly shared primitives belong in `global.css`.

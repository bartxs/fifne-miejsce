// @ts-check
import { defineConfig } from 'astro/config';

// Deploy target: GitHub Pages (see DECISIONS.md).
// - For a USER/ORG page (user.github.io) or a custom domain, leave `base` as '/'.
// - For a PROJECT page (user.github.io/fifne-miejsce), set base: '/fifne-miejsce'
//   and update `site` to the full URL. Update both before launch once the
//   repo name / domain is known.
export default defineConfig({
  site: 'https://bartxs.github.io',
  base: '/fifne-miejsce',
  trailingSlash: 'ignore',
});

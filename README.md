# YouTube Essentials website

Run `bun install` and `bun run dev` for local development. Use `bun run typecheck`, `bun run lint` and `bun run build` for verification. Run `bun run preview` to test the static output in `dist/`.

English lives at `/`, French at `/fr/`, Japanese at `/ja/`, Arabic at `/ar/`, Dutch at `/nl/`, Romanian at `/ro/`, European Portuguese at `/pt-pt/`, Finnish at `/fi/`, Polish at `/pl/` and Russian at `/ru/`. See the [localization guide](src/i18n/README.md) for the glossary, review checklist and instructions for enabling a locale.

The interactive demo in `src/demo` starts unfiltered to make changes visible. It uses fictional metadata and simulated playback. The mountain image, thumbnail sheet and browser logos come from the supplied prototype. Confirm image rights before publication. The product icon comes from the extension. Store links are in `src/lib/constants.ts`.

The production build includes a sitemap, robots.txt and cache headers for hashed assets on Cloudflare Workers Static Assets. The canonical origin comes from `src/lib/constants.ts`. Social previews are static 1200 × 630 PNG files in `public/share-{language}.png`. Update them when changing the hero or adding a language. The demo uses a 960 px WebP preview and reserves the full-size image for high-density desktop playback.

## Production

In Workers Builds, connect this repository, select `main`, build with `bun run verify` and deploy with `npx wrangler deploy`. The build includes TypeScript checks. Keep deployment in one place to avoid duplicate releases.

The extension policy lives under `privacy/` for each language. When the extension's PRIVACY.md changes, update all `src/i18n/locales/*.pages.json` files, including the revision date. The policy describes the extension only.

Use `npx wrangler dev --local` after building to test the production routing. Missing URLs should return the 404 page for the URL’s language, with English as the fallback.

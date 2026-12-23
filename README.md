# YouTube Essentials website

Run `bun install` and `bun run dev` for local development. Use `bun run typecheck`, `bun run lint` and `bun run build` for verification. Run `bun run preview` to test the static output in `dist/`.

English lives at `/` and French at `/fr/`. Add translations under `src/i18n/locales` and register them in `src/i18n/config.ts`. The build generates the corresponding pages and alternate links. Check font coverage when adding languages.

The interactive demo in `src/demo` starts unfiltered to make changes visible. It uses fictional metadata and simulated playback. The mountain image, thumbnail sheet and browser logos come from the supplied prototype. Confirm image rights before publication. The product icon comes from the extension. Store links are in `src/lib/constants.ts`.

The production build includes a sitemap, robots.txt and cache headers for hashed assets on Cloudflare Pages. The canonical origin comes from `src/lib/constants.ts`. Social previews are static 1200 × 630 PNG files in `public/share-{language}.png`. Update them when changing the hero or adding a language. The demo uses a 960 px WebP preview and reserves the full-size image for high-density desktop playback.

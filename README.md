# Retro Gateway

The catalogue for Retro Fetcher, Retro Distro, Arcade Builders and Zevarix Themes.

## Development

Use Node 24. Run `npm ci`, `npm run dev`, `npm run check` and `npm run build`. `npm run preview` serves the static build in `dist/`. The initial implementation is a source branch, not a publication.

- `src/data/products.ts`: verified project copy and screenshot metadata.
- `src/data/themes.ts`: selected upstream palettes, Grey Box adaptation and labeled proposals.
- `src/components/`: reusable application spreads, sliding appearance control and theme gallery.
- `src/styles/catalogue.css`: Wren's approved catalogue visual system, without the mockup review chrome.
- `public/screenshots/`: byte-identical native images, see [capture provenance](docs/screenshots.md).

The website has no accounts or analytics. Fonts are bundled locally through pinned Fontsource packages with system fallbacks; no external font requests are made. No generated UI images are used. Screenshot mode follows the binary Light/Dark control, not the selected palette.

Run `npx playwright install chromium` and `npm run test:browser` after building; the browser suite starts and stops its own preview server. CI saves screenshots and the static site as review artifacts. The browser suite also runs axe-core on the theme matrix and verifies canonical metadata, crawler files, local links and bundled license notices. See [publication readiness](docs/publication.md) for the custom-domain launch gate.

The branded 1280 × 640 social preview is stored in public/og-image.png. Regenerate it with npm run render:social after installing Chromium. It uses the existing cabinet mark and locally bundled fonts, not simulated application screenshots.

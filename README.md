# DevVault

A developer workspace that runs entirely in your browser. Every tool executes in the tab you opened: no upload endpoint, no account, no analytics.

**Live:** https://omarabdelaziz2.github.io/devvault/

## Why it exists

Most "free online tool" sites upload your file to a server you cannot see. DevVault does the work locally with Canvas, Web Crypto, WebAssembly-grade libraries and the File API, so the privacy claim on the front page is true by construction: there is no backend to send anything to.

## What works

88 tools across eight groups. Every one runs client-side:

- **Developer utilities** — JSON format/validate/minify, tree viewer, JSON→TypeScript, JSON→Zod, JSON diff, escape, Base64 (text and files), URL codec, HTML entities, Unicode inspector, JWT decoder, SHA-1/256/384/512 hashing, UUID v4/v7, random strings, password generator with entropy, Unix/ISO timestamp converter, number bases, regex tester with groups, cron builder with next-run calculation, case converter, text statistics, text diff, line tools, lorem (EN/AR), Markdown editor, mock JSON, colour converter, WCAG contrast checker, QR codes.
- **Image tools** — cropper (free and locked ratios, rotate, flip), resizer with ratio lock, compressor with batch queue and ZIP export, converter (WebP/JPEG/PNG/AVIF where supported), SVG optimiser, image→Base64, colour picker from pixels, dominant-palette extractor, favicon set generator, EXIF reader, image inspector, placeholder generator, watermark tool, blur/pixelate.
- **File converter** — PDF merge, split/extract, rotate, page and metadata info, images→PDF, CSV↔JSON, JSON↔XML, YAML↔JSON, Markdown↔HTML, text→PDF, DOCX text extraction, ZIP create and extract.
- **CSS toolkit** — gradient, box shadow, border radius, glassmorphism, flexbox, grid, clip-path, filters, type and text shadow, patterns, keyframes, colour scale generator, live breakpoint viewer.
- **Build & ship** — project structure generator with real ZIP export, README, license, gitignore, changelog, commit message helper, Markdown table.
- **Design system** — tokens, type scale, spacing, live component preview, CSS variables / Tailwind / JSON export, saved systems.
- **API & backend** — request tester (real fetch, CORS honest), HTTP status reference, cURL→fetch/Axios/Node, JSON Schema inference.
- **SEO & accessibility** — meta tags, Open Graph with preview, robots.txt, sitemap, JSON-LD schema, accessibility and launch checklists.

Plus: icons browser (Lucide subset, SVG/JSX/HTML copy, PNG export), curated React component and font directories with real license data, a prompt library, and a local workspace for favorites, recents, snippets, collections and projects.

## Bilingual, properly

English and Arabic, both complete. Switching language flips the document direction, mirrors the rail and arrows, and swaps every string — not just the labels. Numbers stay Latin in both, as Arabic UI convention expects.

## Persistence

`localStorage` on the device: favorites, recents, snippets, collections, projects, design systems, checklist progress, theme and language. Settings has export/import of a full JSON backup, and a wipe.

## Stack

React 18, TypeScript, Vite, Tailwind. pdf-lib for PDF, JSZip for archives, marked for Markdown, js-yaml for YAML, qrcode for QR, Lucide for icons. Built as a single static `index.html` so deployment is static hosting only.

## Run locally

```bash
npm install
npm run dev      # dev server
npm run build    # single-file build into dist/index.html
```

## Deploy

`dist/index.html` is the whole app. Publish it as `index.html` at the root of a GitHub Pages branch, with an empty `.nojekyll` beside it.

## Structure

```
src/
  components/   shell, UI primitives, generated 3D objects
  pages/        dashboard, tool listing, tool page, library pages
  tools/        registry + one module per tool group
  data/         curated library, fonts, prompts, checklists, templates
  store.tsx     localStorage state
  i18n.tsx      EN/AR dictionary and direction handling
```

## Licensing

Bundled code keeps its own license: React (MIT), pdf-lib (MIT), JSZip (MIT), marked (MIT), js-yaml (MIT), qrcode (MIT), Lucide (ISC). Library entries carry their source URL, license name, commercial-use status and a verified date. Nothing is mirrored where a license does not permit it; those entries link to the official source instead.

## Feature status

See [FEATURE_TRACKER.md](FEATURE_TRACKER.md). Planned items are listed with the reason they are not shipped, and there are no buttons that pretend to work.

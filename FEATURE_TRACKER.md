# DevVault — feature tracker

Last updated: 2026-12-18 · build v1.0

Status key: **Working** = implemented and verified in a browser. **Planned** = not shipped, with the reason. Nothing is listed as working unless it was exercised.

## Architecture decision that shapes everything

DevVault is fully client-side and always will be. There is no server, no API route, no database, no auth service and no proxy. Everything runs in the visitor's tab; the only network requests are ones the visitor starts (the API tester, or a link they click). This is a product claim, so the build has to keep it true: a feature that cannot run in a browser is Planned, not faked.

## Working (88 tools)

| Group | Tools |
| --- | --- |
| Developer utilities (29) | JSON format/validate/minify · JSON tree · JSON→TypeScript · JSON→Zod · JSON diff · JSON escape · Base64 (text + file) · URL codec · HTML entities · Unicode inspector · JWT decode · SHA-1/256/384/512 · UUID v4/v7 · random strings · password generator · timestamp converter · number bases · regex tester · cron builder · case converter · text statistics · text diff · line tools · lorem (EN/AR) · Markdown editor · mock JSON · colour converter · contrast checker · QR generator |
| Image (14) | cropper · resizer · compressor (batch + ZIP) · converter · SVG optimiser · image→Base64 · pixel colour picker · palette extractor · favicon set · EXIF reader · image inspector · placeholder generator · watermark · blur/pixelate |
| Files (12) | PDF merge · PDF split/extract · PDF rotate · PDF info · images→PDF · CSV↔JSON · JSON↔XML · YAML↔JSON · Markdown↔HTML · text→PDF · DOCX text · ZIP create/open |
| CSS (13) | gradient · shadow · radius · glass · flexbox · grid · clip-path · filters · type/text-shadow · patterns · keyframes · colour scale · breakpoints |
| Build (7) | structure generator (ZIP) · README · license · gitignore · changelog · commit helper · Markdown table |
| Design system (1) | token generator with CSS/Tailwind/JSON export |
| API (4) | request tester · HTTP status reference · cURL converter · JSON Schema inference |
| SEO & a11y (7) | meta tags · Open Graph · robots.txt · sitemap · JSON-LD schema · accessibility checklist · launch checklist |
| Library pages | icons browser (Lucide subset, copy SVG/JSX/HTML, PNG export) · component directory with license data · font directory with live preview · prompt library · checklists |

## Planned, with reasons

| Item | Why it is not shipped |
| --- | --- |
| **Background remover** | Needs a segmentation model (~40 MB) downloaded to the device plus WebGPU for usable speed. Shipping it half-working, or routing the image to a server, would break the core claim. Next step: bundle an ONNX model with a size/consent prompt and a CPU fallback. |
| **PDF → images** | pdf-lib writes and edits PDFs but cannot rasterise them. Honest options are bundling pdf.js with its worker (~1 MB) or a WASM renderer. Deferred rather than shipped broken. |
| **DOCX → PDF** | Requires a full layout engine. LibreOffice cannot run in a tab, and renaming a file is not conversion. DOCX *text* extraction works (see Working). |
| **Server-side anything** | Removed from the plan by design: no Postgres, Prisma, REST API, auth server, admin server, Docker. A "local resource manager" replaces the admin dashboard, and community submissions would become prefilled GitHub issues. |
| **Chrome/Firefox extension** | Separate deliverable with its own store review. The website does not depend on it. |
| **PWA / offline service worker** | The app is one static file and already loads offline once cached, but a real service worker with an install prompt is not wired yet. Adding it is the next small win. |
| **Fonts and assets beyond Google Fonts previews** | The directory links to official sources with license data. Mirroring font binaries or stock assets would need redistribution rights per item. |
| **Analytics** | Deliberately absent. Nothing phones home. |

## Verified in this build

- Production build compiles (Vite, TypeScript strict) and produces a single `dist/index.html` (~1.17 MB, 405 KB gzipped).
- All 90 routes load in headless Chrome with zero console errors and non-empty content.
- Functional checks: JSON formatter reports `line 1, column 8` for malformed input and formats valid input; SHA-256 of `devvault` matches Node's crypto; Arabic Base64 round-trips; CSV→JSON emits typed records; image compression reports a real before/after delta; PDF merge produces a downloadable `merged.pdf` from two inputs; regex tester reports match count; Markdown renders; design system emits `--color-primary`.
- Both languages rendered at 1600×1000: English LTR and Arabic RTL.

## Known limits

- PNG export ignores the quality slider (lossless by definition).
- AVIF encoding depends on the browser; the UI hides the option when unsupported.
- The API tester is subject to CORS, and the UI says so at the point of use.
- Text→PDF uses PDF standard fonts, so Arabic text is not typeset there; the UI states it rather than producing boxes.
- Icon browser ships a curated Lucide subset, not all 1,500 icons; the page links to the full set.

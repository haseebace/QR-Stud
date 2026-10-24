# QR Stud

![QR Stud Preview](public/Designing_social_preview_image_2K_20261009210451.jpg)

QR Stud is an English-first, SEO-focused tools site for generating QR codes in bulk. The primary workflow accepts one value per pasted line, a CSV file, or an XLSX file, lets the user map content and optional filename columns, previews a small set of codes, and produces named PNG files individually or in one ZIP. It also includes explanatory guides and a limited single-contact vCard workflow.

🌐 [Open QR Stud](https://qrstud.com)

<a href="https://verifieddr.com/website/qrstud-com" target="_blank"><img src="https://verifieddr.com/badge/qrstud-com.svg?metric=truedr" alt="Verified DR - Verified Domain Rating for qrstud.com" width="220" height="68" /></a>

## Privacy and processing

- Input text and files are parsed in the browser.
- QR encoding, PNG rendering, and ZIP creation happen on the user's device.
- The application has no backend API, database, authentication, payments, server-side uploads, or QR service.
- QR payloads, imported file contents, filenames, spreadsheet headers, and contact data are not sent to analytics, logs, or third parties.
- Optional browser analytics is configured through PostHog. It records privacy-reviewed workflow events and anonymous page-performance data, not QR or file contents; verify the deployment environment and privacy notice before launch.
- CSV and XLSX uploads accept `.csv` and `.xlsx`; legacy `.xls` files are not supported.
- Generated filenames are sanitized and duplicate names receive deterministic suffixes.

## Stack

The project uses the Next.js App Router with strict TypeScript, the root-level `app/` directory, and the `@/*` import alias.

| Package                                                          | Role                                                                            |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Next.js `16.4.0`                                                 | App Router, static page rendering, metadata routes, and production build/server |
| React / React DOM `19.3.0`                                       | UI rendering and client-side interactive tool islands                           |
| TypeScript `^5`                                                  | Static type checking                                                            |
| Tailwind CSS `^4` and `@tailwindcss/turbopack`                   | Styling and the Tailwind Turbopack loader                                       |
| `qrcode` `^1.5.4`                                                | QR module encoding; loaded when generation starts                               |
| `jszip` `^3.10.2`                                                | Creates the downloadable PNG ZIP                                                |
| `papaparse` `^5.7.0`                                             | Parses CSV input in the browser                                                 |
| `read-excel-file` `^9.3.12`                                      | Reads XLSX worksheets in the browser                                            |
| Framer Motion `^14.0.0`                                          | UI transitions and reduced-motion-aware animation                               |
| `lucide-react` `^1.52.0`                                         | Interface icons                                                                 |
| Vitest `^4.0.18`                                                 | Unit, boundary, integration, and production-response tests                      |
| React Testing Library `^16.3.3`, user-event, jest-dom, and jsdom | React interaction tests and DOM assertions                                      |
| `jsqr` `^1.4.0` and `pngjs` `^7.0.0`                             | Test-only decoding and inspection of generated PNG bytes                        |
| ESLint `^9` and `eslint-config-next` `16.4.0`                    | Linting                                                                         |

QR and ZIP libraries are dynamically imported for the generation path. Batch generation uses a native dedicated Web Worker when `Worker` and `OffscreenCanvas` are available, with a yielding main-thread fallback otherwise.

## Local setup

Use npm from the repository root. Node and npm versions should match the repository environment; do not add another package manager or lockfile.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` unless Next.js reports another port.

`.env.example` documents the current public build-time settings:

```text
NEXT_PUBLIC_SITE_URL=https://qrstud.com
NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN=your_posthog_project_token_here
NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
```

`NEXT_PUBLIC_SITE_URL` must be an absolute HTTP(S) origin with no path, query, fragment, credentials, or trailing content beyond an optional root slash. It is a public build-time value, not a secret. If it is unset, the application uses `https://qrstud.com`; rebuild after changing it. PostHog variables are also public client configuration; do not put private credentials in `NEXT_PUBLIC_` variables.

## npm commands

```bash
npm run dev                 # development server
npm run lint                # ESLint
npm run typecheck           # TypeScript, no emit
npm test                    # Vitest
npm run test:production     # production build plus HTTP/SEO checks
npm run build               # production build
npm run start               # serve a completed production build
```

## Local Git hooks

Husky installs the repository hooks through the npm `prepare` script. The fast
`pre-commit` hook runs `lint-staged`, which applies ESLint fixes and Prettier
only to staged source and documentation files. The `pre-push` hook runs the
full Vitest suite, strict TypeScript checking, and the Next.js production
build; any failure blocks the push.

```bash
npm install                  # installs dependencies and enables Husky
npx lint-staged              # manually run staged-file checks
npm run test:ci              # the full single-run Vitest command used by pre-push
```

Vitest 4 is configured with `vitest run`; its installed CLI does not support
the older `--related` flag, so related-test mode is intentionally not used in
the commit hook.

## SEO configuration

`lib/seo.ts` is the shared source of truth for `SITE_URL` and the explicit public-route inventory. `SITE_URL` validates `NEXT_PUBLIC_SITE_URL` and supplies the fallback production origin. It is used by:

- `app/layout.tsx` for `metadataBase` and the site-wide title template.
- Page metadata helpers for descriptions, self-referencing canonicals, and matching Open Graph URLs.
- `app/robots.ts` for the sitemap URL. All user agents are allowed; retrieval crawlers are not blocked.
- `app/sitemap.ts` for absolute URLs and deterministic editorial `lastModified` dates.
- `components/site/structured-data.tsx` and `lib/article-seo.ts` for escaped JSON-LD used by public pages and editorial content, including `WebApplication`, `BreadcrumbList`, and article data where applicable.

The current public-route inventory contains 13 statically prerendered routes. The repository includes `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`, a generated `app/manifest.ts`, a light `themeColor` viewport declaration, and a 1200×630 derivative of the supplied social preview at `public/og/qr-stud-bulk-qr-codes.jpg`, used by the home page and primary bulk/Excel tools for Open Graph and Twitter cards. Tool pages emit `WebApplication` and `BreadcrumbList` JSON-LD; editorial pages emit article and breadcrumb data where applicable.

## Current routes

- `/` — home/tools hub
- `/bulk-qr-code-generator` — primary bulk QR generator
- `/bulk-qr-code-generator-from-excel` — spreadsheet-focused QR workflow
- `/bulk-vcard-qr-code-generator` — single-contact vCard QR workflow
- `/bulk-barcode-and-qr-code-generator` — barcode/QR scope page; barcode export is not implemented
- `/guides` — guides hub
- `/guides/how-to-make-qr-codes-in-bulk`
- `/guides/qr-code-print-size`
- `/guides/qr-code-error-correction`
- `/best-bulk-qr-code-generators` — comparison framework
- `/about`
- `/privacy`
- `/contact`

## Vercel deployment

The application is suitable for a Git-connected Vercel project using the standard `npm run build` and `npm run start` scripts. Configure `NEXT_PUBLIC_SITE_URL=https://qrstud.com` in the Vercel build environment, then verify the generated metadata, `/robots.txt`, and `/sitemap.xml` on the deployed origin.

The intended canonical host is the apex `qrstud.com`. Configure DNS, HTTPS, and a permanent redirect from `www.qrstud.com` to `https://qrstud.com`; also redirect HTTP to HTTPS. These host and protocol redirects are deployment configuration, not implemented in `next.config.ts`, so they must be checked in Vercel/Cloudflare after deployment. The repository does not use a backend and does not currently enable static export.

## Known launch gaps

The local production build and automated tests cover the implemented workflows and public-route responses, but the following still require work or verification before launch:

- Live Vercel deployment, DNS, HTTPS, apex/www redirects, and deployed worker behavior have not been audited.
- Native browser E2E checks, including real canvas/worker execution and iOS Safari behavior, are still needed.
- Mobile layout, zoom, contrast, screen-reader behavior, and field Core Web Vitals remain unmeasured; the launch batch soft limit is not performance-validated.
- Structured data still needs external Rich Results validation, and Google Search Console/Bing Webmaster Tools setup and sitemap submission remain outstanding.
- Barcode generation is intentionally not implemented. SVG output, logos, captions, PDF labels, and spreadsheet vCard batches are outside the current MVP; vCard currently supports one contact.
- About, Privacy, and Contact pages still need final operator and support details.
- The supplied social preview image is available at `public/Designing_social_preview_image_2K_20261009210451.jpg`; its 1200×630 derivative is used for the home page and primary bulk/Excel tools. Additional route-specific social images can be added if social sharing coverage expands.

The footer includes the required attribution that “QR Code” is a registered trademark of Denso Wave Incorporated, without implying affiliation.

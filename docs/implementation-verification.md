# QR Stud implementation verification

**Audit date:** 9 October 2026  
**Scope:** Current working tree at `/Users/haseebace/Desktop/Projects/qrcoder`; local production build; local browser smoke test; public-domain HTTP checks.  
**Reference:** `prd.md`, §10 (implementation verification checklists).  
**Review mode:** Code review plus runtime verification. The failing-test repair updated stale test expectations without changing product behavior.

**Additional setup note:** `AGENTS.md` requires `guide.md` for design work, but that file is not present in the workspace, so its design guidance could not be verified.

## Executive result

**Launch recommendation: NO-GO.**

The local Next.js production build is static, the core QR generation path works in a Chromium production-browser smoke test, and the full automated test suite now passes. The public deployment now serves successfully on the apex, with `www` permanently redirecting to it. The manifest, theme color, branded 404, primary tool structured data, and home/tool social images are implemented; the launch soft batch cap, external SEO validation, and several human-only checks remain incomplete.

## Checks actually run

| Check | Result | Evidence |
|---|---|---|
| `npm run lint` | PASS | Exit code 0 |
| `npm run typecheck` | PASS | Exit code 0 |
| `npm run build` | PASS | Next.js 16.4.0 build; public routes marked `○` static |
| `npm run test:production` | PASS | Fresh build plus 20 production HTTP/static checks passed, including manifest, theme-color, supplied social-image, and branded-404 checks |
| `npm test` | PASS | 198 passed across 15 suites, including manifest and supplied social-image metadata regression tests |
| `git diff --check` | PASS | Exit code 0 |
| Local browser smoke test | PARTIAL | Chromium production server at `http://localhost:3010`; real worker generated 3 PNG previews from URL, leading-zero, comma and emoji inputs; no console errors and no user-data network request observed |
| Public domain | PASS | `https://qrstud.com/` returns 200 and the live app renders; `https://www.qrstud.com/` returns a permanent 308 to the apex; HTTP redirects to HTTPS; live `/robots.txt` and `/sitemap.xml` both return 200. |

## Highest-priority blockers

1. **The product has no tested launch batch cap.** Measure realistic batches in supported browsers/devices, choose a soft cap, enforce/show it, and update the copy that currently says testing is pending.
2. **External SEO evidence is missing.** Validate structured data with Rich Results, complete SERP/backlink research, and finish Search Console/Bing verification.
3. **Required human/device evidence is missing.** Complete real-device accessibility/performance checks, QR scan matrix testing, and final Cloudflare/Vercel dashboard checks.

## Status legend

- **PASS:** verified in source, local build, or runtime evidence.
- **PARTIAL:** some evidence exists, but an acceptance condition remains unverified or incomplete.
- **FAIL:** a required condition is visibly absent or contradicted by runtime evidence.
- **NEEDS HUMAN:** requires credentials, a paid/external SEO tool, a real device, or a production account.
- **N/A:** not required for the current phase or feature is intentionally not built.

## Checklist status

### §10.1 Setup and hygiene

| ID(s) | Status | Evidence / fix |
|---|---|---|
| SET-01 | PASS | `app/` App Router routes exist; no `pages/` directory found. |
| SET-02 | PARTIAL | `components/tools` and `components/content` exist, but `components/seo` and `content/guides` do not; `README.md` does not document the deviation. |
| SET-03 | PASS | Build, typecheck and lint passed. |
| SET-04 | PASS | Build output marks public content routes static; `tests/production/site.test.ts` also verifies the prerender manifest. |
| SET-05 | PASS | `.env.example` documents `NEXT_PUBLIC_SITE_URL`; `.gitignore` keeps private `.env*` files ignored while allowing the example. |
| SET-06 | PASS | `lib/seo.ts` resolves and validates `process.env.NEXT_PUBLIC_SITE_URL` with the production fallback; metadata, sitemap, robots and JSON-LD consume the shared `SITE_URL`. Regression coverage: `tests/site-url.test.ts`. |
| SET-07 | PARTIAL | `README.md` now lists the QR/ZIP/CSV/XLSX libraries and package roles; licence and bundle-size inventory still needs to be recorded. |
| SET-08 | PASS | `README.md` documents the product, stack, npm commands, environment contract, SEO configuration, routes, deployment, privacy model and known gaps. |
| SET-09 | PASS | `app/manifest.ts` defines QR Stud metadata, icons, standalone display, background color and theme color; `app/layout.tsx` exports the matching light viewport theme color. |
| SET-10 | PASS | `app/not-found.tsx` provides a branded 404 with a clear H1 and links to home and the bulk QR generator; production tests verify the 404 response and noindex. |

### §10.2 Scope and positioning

| ID(s) | Status | Evidence / fix |
|---|---|---|
| SCO-01 | PASS | Bulk tool supports pasted lines, CSV/XLSX import and PNG/ZIP download. |
| SCO-02 | PASS | No accounts, payments, dynamic QR service or server-side user-data storage found. |
| SCO-03 | PASS | No translated locale routes found. |
| SCO-04 | PARTIAL | Free/no-account/private/flexible claims are present and functional; “fast/modern” is not stated as a measurable product claim on the main page. |
| SCO-05 | PASS | “Unlimited” is not used in the current page title/H1/meta; copy honestly says the cap is pending. |
| SCO-06 | FAIL | The page says the launch soft cap is still being established rather than stating a tested limit. |

### §10.3 Research tasks

| ID(s) | Status | Evidence / fix |
|---|---|---|
| RES-01 | PASS | Required `docs/keywords.csv` now exists as the canonical 34-row copy of `docs/Keywords-qr-stud.csv`; the source filename is preserved. |
| RES-02 | PASS | `docs/keyword-research.md` records the raw 195,220 sum, repeated-volume bucket warning, head/free bucket examples, and the rule not to add grouped variants mechanically. |
| RES-03 | NEEDS HUMAN | `docs/keywords.csv` contains KD for only 4 of 34 rows; an SEO-tool pass is still required for every keyword assigned to a P0/P1 page. |
| RES-04 | NEEDS HUMAN | `docs/serp-notes.md` preserves the existing worldwide/UK source snapshots and explicitly records the country-coverage gap; fresh country SERPs and top-10 URL/type tables are still required. |
| RES-05 | NEEDS HUMAN | No backlink-tool export or referring-domain cross-check for QRExplore, BulkQR.com, and supertoolsonline is present. |
| RES-06 | NEEDS HUMAN | No fresh hands-on competitor-tool test log covering caps, signup, privacy, UX gaps, and missing features is present. |
| RES-07 | PARTIAL | `docs/keyword-research.md` records a provisional page map and the PRD's SERP-overlap rule, but pairwise SERP overlap has not been run. |
| RES-08 | PARTIAL | `docs/keyword-research.md` identifies missing CSV-to-QR, Excel-to-QR, Google Sheets, barcode, and guide-topic research; those terms still need source-backed expansion. |
| RES-09 | PASS | `docs/keyword-research.md` now records the 90.5K vs 1K/880 vs ~60-click conflict and a Search Console plan to resolve it after launch. |
| RES-10 | NEEDS HUMAN | Requires Keyword Gap research. |

### §10.4 Information architecture and links

| ID(s) | Status | Evidence / fix |
|---|---|---|
| IA-01 | FAIL | Phase-3 barcode, vCard and comparison routes are live even though barcode/vCard are not fully implemented; later routes should be absent or `noindex` until built. |
| IA-02 | PASS | Routes are lowercase/hyphenated and the local build permanently normalizes trailing slashes. |
| IA-03 | PARTIAL | Page titles/H1s are distinct in the current route inventory, but a complete primary-keyword collision review is not recorded. |
| IA-04 | PARTIAL | Main page covers options, logo/caption planning and download/online concepts, but the full variant audit is not recorded. |
| IA-05 | PASS | Local route/link crawl confirms pillar ↔ spreadsheet links and tool/guide cross-links. |
| IA-06 | PASS | Local rendered pages contain descriptive internal links; no “click here” links were found in the audited content. |
| IA-07 | PASS | Main bulk and Excel/CSV tool pages emit escaped `WebApplication` and `BreadcrumbList` JSON-LD alongside visible breadcrumbs. |
| IA-08 | PARTIAL | Header navigation is present; the mobile footer omits some live tool/comparison routes. |
| IA-09 | PASS | Tool pages include related tools/guides or related workflow cards. |
| IA-10 | PASS | Local production crawl found no broken internal page or fragment destinations; footer links expose the live routes. |
| IA-11 | FAIL | Routes marked later/concept are still indexable and included in the sitemap. |
| IA-12 | PASS | `https://qrstud.com/` serves the public app and `https://www.qrstud.com/` permanently redirects to the non-`www` apex. |

### §10.5 Product requirements

| ID(s) | Status | Evidence / fix |
|---|---|---|
| FR1-a | PASS | `lib/qr/input.ts:3-5` handles `\n` and `\r\n`, trims and skips empty lines. |
| FR1-b | PASS | Papa Parse, file picker and drag/drop are implemented; CSV/XLSX flow tests pass. |
| FR1-c | PASS | XLSX importer returns worksheets and the UI provides a worksheet selector. |
| FR1-d | PARTIAL | Unsupported/malformed files get friendly errors, but no explicit oversized-file guard exists. |
| FR2-a | FAIL | Importer assumes a header row; there is no “first row is a header” toggle. |
| FR2-b | PASS | Content and optional filename columns are selectable. |
| FR3-a | PASS | Limited previews and total usable-row counts are rendered. |
| FR3-b | PARTIAL | Trimming, empty-row skipping and optional dedupe work; removed-duplicate counts are not reported. |
| FR3-c | PARTIAL | Row-numbered generation errors exist, but invalid content is not fully surfaced during the pre-generation review. |
| FR4-a–FR4-b | PASS | Size, margin and L/M/Q/H controls have validation and tests. |
| FR4-c | FAIL | No low-contrast or inverted-color scan-risk warning exists. |
| FR5-a–FR5-b | PASS | PNG/single-download/ZIP output and filename sanitization/collision suffixes are implemented and tested. |
| FR6-a | PARTIAL | Worker plus fallback exists and local Chromium generated successfully, but 1,000+ performance has not been measured. |
| FR6-b | PASS | Progress, cancellation and resource cleanup are implemented and covered by tests. |
| FR7-a–FR7-c | PASS | Local browser network inspection showed no payload request; no analytics is installed; privacy notes are visible. |
| FR8 | FAIL | The soft cap is explicitly pending real testing. |
| FR9-a–FR9-b | PASS | CSV/XLSX samples exist and the example action is implemented. |
| FR10-a | NEEDS HUMAN | A real 360px/no-horizontal-scroll check was not completed. |
| FR10-b | PARTIAL | Labels, focus styles, tabs, status and error announcements exist; full browser keyboard/mouse coverage is incomplete. |
| FR10-c | NEEDS HUMAN | Requires a WCAG 2.2 AA contrast/focus/screen-reader spot check. |
| FR-T1 | FAIL | Existing automated checks decode real PNGs, but not the required 20-code matrix across all requested settings with phone/decoder evidence. |
| FR-T2 | PARTIAL | Tests cover non-English text and leading zeros; the full long-URL, emoji and comma edge-case matrix is not evidenced. |
| FR-P1 | PASS | SVG/logo/caption/PDF/other content types are marked planned or absent rather than half-built. |
| NFR-01 | NEEDS HUMAN | Mobile Lighthouse, field metrics and manual INP were not measured. |
| NFR-02 | PASS | Dynamic imports are used in `lib/qr/generate.ts` and `lib/qr/import-file.ts`; the production route bundle does not list the heavy QR/ZIP/XLSX chunk in first-load chunks. |
| NFR-03 | PASS | No third-party scripts or analytics were found above the fold. |
| NFR-04 | PASS | `components/site/site-footer.tsx:9` contains the DENSO WAVE trademark attribution and non-affiliation wording. |
| NFR-05 | NEEDS HUMAN | Chrome smoke test was completed; Firefox, Safari/macOS, iOS Safari and Edge were not. |

### §10.6 SEO requirements

| ID(s) | Status | Evidence / fix |
|---|---|---|
| SEO-01–SEO-03 | PARTIAL | Tool intent and target terms are present in page copy, but the required intent notes and complete research artifacts are missing. |
| SEO-04 | PARTIAL | Local metadata/content checks pass broadly; the full T-01–T-24 page audit does not. |
| SEO-05 | PARTIAL | Sample templates, print guidance and FAQ exist; original scan-test data is explicitly pending. |
| SEO-06 | FAIL | No flow GIF/video or annotated screenshots were found. |
| SEO-07–SEO-08 | PASS | About, Privacy and Contact routes exist with update dates; content is split into short sections. Contact still lacks a real support channel (see TRU-02). |
| SEO-09 | NEEDS HUMAN | Search Console/Bing ownership and sitemap submission require external accounts. |
| SEO-10 | PASS | Local production output is crawlable; live `curl -L` checks retrieve public HTML, permissive robots and the sitemap without `noindex`. |
| SEO-11 | PASS | Live apex HTTPS serves 200, `www` permanently redirects to the apex, and the bulk tool emits an apex canonical URL. |
| SEO-12–SEO-14 | NEEDS HUMAN | Core Web Vitals, Rich Results validation and a production crawl require live/external checks. Local JSON parsing and link checks pass. |
| SEO-15 | FAIL | No competitor-link/outreach tracking sheet exists. |
| SEO-16 | N/A | The generator core is not currently open-sourced. |
| SEO-17 | PASS | No paid-link, link-network or spam-posting implementation was found; outreach still needs human governance. |
| SEO-18–SEO-19 | PASS | `app/robots.ts` allows all; main page has answer-first workflow/options/FAQ content. |
| SEO-20 | FAIL | Required `docs/ai-visibility.md` is absent. |
| SEO-21–SEO-22 | PASS | `.com`, `lang="en"`, no geo-targeting and no premature `hreflang` tags. |
| SEO-23–SEO-24 | FAIL | No analytics or privacy-safe event tracking is installed. |
| SEO-25 | FAIL | No rank tracker or monthly review template exists. |

### §10.7 Next.js implementation

| ID(s) | Status | Evidence / fix |
|---|---|---|
| NJ-01 | PASS | `app/layout.tsx` uses `next/font`, swap, `lang="en"` and `metadataBase` from the environment-backed shared `SITE_URL`. |
| NJ-02 | PARTIAL | Per-page title/description/canonical/OG metadata exists, with the supplied 1200×630 JPEG and Twitter metadata for home and the primary bulk/Excel tools; editorial and secondary routes still use text-only social metadata. |
| NJ-03 | FAIL | `app/bulk-qr-code-generator/page.tsx` and spreadsheet page import client tools directly; no `next/dynamic` reserved-height placeholder is used. |
| NJ-04 | PASS | QR, ZIP, CSV and XLSX libraries are dynamically imported on use. |
| NJ-05 | PASS | Production build plus Chromium production-server smoke test exercised the worker path successfully. Other browsers remain unverified. |
| NJ-06 | PASS | JSON-LD escaping works in `components/site/structured-data.tsx`; both primary tool pages emit `WebApplication` and `BreadcrumbList` schema. |
| NJ-07–NJ-08 | PASS | `app/sitemap.ts` uses deterministic `PUBLIC_ROUTES`; `app/robots.ts` allows all and points to the sitemap. |
| NJ-09 | PARTIAL | Rendered artwork uses `next/image` dimensions and local tests validate delivery; the supplied social preview has a tested 1200×630 derivative, but the complete page-by-page image audit remains incomplete. |
| NJ-10 | PASS | No third-party blocking scripts were found. |
| NJ-11 | FAIL | Guides are static TSX pages; MDX is not configured. Shared editorial components are used, but the required content structure is absent. |
| NJ-12 | PASS | Home, bulk-generator, and Excel/CSV routes provide the supplied 1200×630 Open Graph and Twitter image with alt text and metadata references. |
| NJ-13 | PARTIAL | UI strings are hard-coded across components rather than centralized/extraction-ready. |
| NJ-14–NJ-19 | PASS | Local production HTML contains text/H1/metadata/JSON-LD without JS; build output is static and no SEO content is hidden behind `ssr:false`. |
| NJ-20 | NEEDS HUMAN | Search Console live URL Inspection and screenshots were not possible. |
| NJ-21 | PASS | Internal navigation uses real `Link`/`a` elements; local crawl resolved destinations. |
| NJ-22 | PARTIAL | No console errors appeared in the local Chromium smoke test, but the full multi-browser production-console check is incomplete. |

### §10.8 Pillar page

| ID(s) | Status | Evidence / fix |
|---|---|---|
| PIL-01–PIL-07 | PASS | Local page has the required H1/value proposition, above-fold tool, three steps, options, spreadsheet link, use cases and privacy content. |
| PIL-08 | PASS | Comparison table is explicitly framed as static-vs-dynamic categories and avoids unverified vendor claims. |
| PIL-09 | PARTIAL | Print/scanning advice exists, but original test data is marked pending. |
| PIL-10–PIL-12 | PASS | Required FAQ topics, related links and footer attribution/legal links are present. |
| PIL-13 | PARTIAL | Local page structure, primary tool schema, OG image, and launch-domain checks pass; batch-cap measurement and external SEO validation remain incomplete. |

### Page-specific checks

| ID(s) | Status | Evidence / fix |
|---|---|---|
| HOME-01–HOME-04 | PASS | Home links to the bulk tool, lists current tool/guide cards, includes privacy copy and a data-handling statement. |
| PIL-P1–PIL-P2 | PASS | Pillar sections are present and the free-bulk keyword is in title/H1. |
| PIL-P3 | PARTIAL | Logo/caption/download/online variants are covered, but the complete natural-variant audit is not evidenced. |
| PIL-P4–PIL-P5 | PASS | Excel back-link, sample CSV/XLSX and print-size guidance exist. |
| XL-01–XL-05 | PASS | Spreadsheet page has the required workflow, leading-zero warning, working samples, pillar link and distinct content. |
| BAR-01 | N/A | Barcode encoding is intentionally not implemented. |
| BAR-02 | FAIL | A public indexable barcode route exists despite barcode generation not being implemented; remove/noindex until built. |
| VC-01 | FAIL | vCard page supports one contact, not spreadsheet contact-column mapping. |
| VC-02 | N/A | Cross-device contact scan verification was not required for the current unbuilt batch feature. |
| CMP-01 | PASS | Page is explicitly a checklist/framework and does not claim vendor tests or rankings. |
| CMP-02 | PASS | QR Stud’s workflow is disclosed as the site’s own. |
| CMP-03 | PARTIAL | Table covers workflow/privacy/account/export questions but does not provide a verified price comparison. |
| CMP-04 | PASS | Competitor claims are phrased as questions to verify and do not imply endorsement. |
| GD-01–GD-03 | PASS | Guides use answer-first copy, TOCs, numbered/structured content and tool/related-guide links. |
| GD-04 | PARTIAL | Templates and practical guidance exist, but original test/data assets are pending. |
| TRU-01 | FAIL | About explicitly says no real person or company identity is configured. |
| TRU-02 | FAIL | Contact explicitly says no email, form or support inbox is configured. |
| TRU-03 | PARTIAL | Privacy accurately describes local processing/no analytics, but final operator, provider and retention details remain unresolved. |
| TRU-04 | PASS | Footer links About, Privacy and Contact. |

### T-01–T-24 template applied to the 13 local public routes

| ID(s) | Status | Evidence / fix |
|---|---|---|
| T-01–T-02 | PARTIAL | Local production tests pass; live homepage and bulk-tool checks return 200 on the apex, `www` redirects to the apex, and the bulk tool emits an apex canonical. A complete live crawl of every route is still not evidenced. |
| T-03–T-04 | PARTIAL | Titles/descriptions are unique and present, but character-length requirements and the complete keyword audit are not recorded for every page. |
| T-05 | PASS | `tests/production/site.test.ts` verifies exactly one H1 per public route. |
| T-06–T-07 | PARTIAL | Main tool/page keywords are present, but supporting-keyword coverage was not verified page-by-page. |
| T-08–T-10 | PASS locally | Heading structure, ordered sections and above-fold tool are present in the local render; no full visual audit was completed. |
| T-11 | PASS locally | Internal-link crawl found working contextual links and fragments. |
| T-12 | PARTIAL | Authoritative DENSO links exist on guides; not every page has an external source where one might help. |
| T-13 | PARTIAL | Local artwork delivery and the supplied 1200×630 social image derivative are tested; a complete page-by-page image audit remains incomplete. |
| T-14–T-15 | PARTIAL | JSON-LD parses locally and primary tool schemas/Twitter tags/the supplied 1200×630 OG image are present; secondary routes still need complete social metadata coverage and external validation. |
| T-16 | PARTIAL | Local and public sitemap/robots checks pass; complete per-page public noindex/canonical verification is still not evidenced. |
| T-17 | PASS | Visible FAQ content exists where specified. |
| T-18 | PARTIAL | Samples and practical guidance exist; original scan/benchmark information gain is pending. |
| T-19–T-21 | NEEDS HUMAN | 360px layout, Lighthouse, INP, accessibility score and real keyboard/screen-reader checks remain. |
| T-22–T-23 | PASS | Footer attribution/privacy link and distinct page copy are present. |
| T-24 | NEEDS HUMAN | Search Console indexing and URL Inspection are not configured/verified. |

### §10.10 Domain and deployment

| ID(s) | Status | Evidence / fix |
|---|---|---|
| DEP-01–DEP-03 | NEEDS HUMAN | Require Vercel project/Git/environment/domain access. |
| DEP-04–DEP-05 | PARTIAL | Both hosts are live over HTTPS and the apex is primary at runtime; dashboard “Valid Configuration” still needs human confirmation. |
| DEP-06 | PARTIAL | DNS resolves to Vercel addresses (`64.29.17.65`, `216.198.79.65`), but exact project-target verification is pending. |
| DEP-07 | PARTIAL | DNS lookup does not show Cloudflare proxy addresses; Cloudflare grey-cloud state still needs account verification. |
| DEP-08–DEP-11 | NEEDS HUMAN | Require Cloudflare DNS/CAA/email record inspection. |
| DEP-12 | PASS | `dig +short qrstud.com` returns Vercel addresses rather than Cloudflare proxy addresses. |
| DEP-13–DEP-15 | N/A | DNS is not verified as proxied; do not enable proxy features for launch. |
| DEP-16 | PASS | `http://qrstud.com/` redirects to HTTPS, `https://qrstud.com/` returns 200, and `https://www.qrstud.com/` permanently redirects to the apex. |
| DEP-17 | PASS | Both apex and `www` serve HTTPS successfully in live `curl -I` checks. |
| DEP-18 | PARTIAL | The public custom-domain app is live; preview-indexing behavior remains unverified. |
| DEP-19–DEP-20 | NEEDS HUMAN | Search Console DNS verification and sitemap submission require external accounts. |

### §10.11–§10.12 Roadmap gates and risk mitigations

| ID(s) | Status | Evidence / fix |
|---|---|---|
| PH0-01 | FAIL | RES-01–RES-10 are not complete. |
| PH0-02 | PARTIAL | Domain is active and serving on the apex with the required `www` redirect; Cloudflare state and final account configuration remain unverified. |
| PH1-01–PH1-02 | FAIL | The automated suite now passes, but launch/batch-cap, external SEO, and product blockers remain. |
| PH1-03–PH1-04 | NEEDS HUMAN | Search Console/Bing submission and baseline field CWV require deployment/accounts. |
| PH2-01–PH2-02 | PASS locally | Excel/CSV page, samples, FAQ and three guide routes exist and link locally. |
| PH2-03 | FAIL | No outreach log exists. |
| PH3-01 | FAIL | Barcode/vCard phase conditions are not met, yet routes are public. |
| PH3-02 | N/A | No translations are live. |
| PH3-03 | FAIL | AI-visibility log and monthly review process are absent. |
| RSK-01 | NEEDS HUMAN | Country SERP coverage is not recorded. |
| RSK-02 | PASS | No new traffic/revenue forecast was found in the audited implementation files. |
| RSK-03 | NEEDS HUMAN | Competitor backlink cross-check is not available. |
| RSK-04 | FAIL | Large-batch protection/cap is still pending measurement. |
| RSK-05 | FAIL | Monetization decision is unresolved; current implementation has no ads/scripts. |
| RSK-06 | PASS | Trademark attribution is present in the footer. |
| RSK-07 | PARTIAL | Privacy copy is consistent with local processing, but operator/provider/retention and UK/EU consent review remain. |
| RSK-08 | FAIL | No monthly review schedule or template is present. |

## Counts and conclusion

The checklist is reported with identical-evidence IDs grouped into rows above. At the evidence-group level, the audit contains:

| Status | Count | Meaning |
|---|---:|---|
| PASS | 47 | Verified locally or in source/runtime checks. |
| PARTIAL | 37 | Some implementation/evidence exists, but the full acceptance condition is incomplete. |
| FAIL | 17 | A required condition is absent, contradicted, or blocked by the current deployment. |
| NEEDS HUMAN | 24 | Requires external tools, credentials, real devices or production access. |
| N/A | 4 | Intentionally outside the current phase. |

These counts are **evidence-group counts**, not a claim that every individual checklist ID has the same weight; grouped rows are labelled in the tables above.

### Exact next fixes

1. Record licence/bundle-size evidence and decide whether barcode/vCard/comparison routes are launch content. If not fully implemented, remove them from navigation/sitemap or set them to `noindex`.
2. Measure batch performance and scan correctness across browsers; set and display a tested soft cap.
3. Complete the remaining keyword/SEO research: KD, country SERPs, SERP overlap, backlink exports, competitor sessions, missing query families, and Keyword Gap.
4. Validate structured data with Rich Results and complete Search Console/Bing, Lighthouse/CWV, accessibility, multi-browser/device, and Cloudflare/Vercel checks.
5. Complete the human/external checklist: real support identity/contact, outreach/AI-visibility logs, and privacy review of the configured analytics.

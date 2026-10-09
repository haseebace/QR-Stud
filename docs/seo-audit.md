# QR Stud SEO and Next.js Technical Audit

**Site:** `https://qrstud.com`  
**Deployment target:** GitHub-connected Vercel project  
**Audit date:** 8 October 2026  
**Scope:** App Router routing, static rendering, metadata, sitemap, robots, internal navigation, guide/article on-page SEO, and deployment configuration

**Status update:** Code fixes verified against the local production build on 8 October 2026. Public HTTP checks also observed the apex deployment and host redirects, but search-engine submissions, structured-data validation, and field Core Web Vitals remain outstanding. Original audit evidence below is retained as historical context.

## Executive summary

The application uses the Next.js App Router and its primary routes are statically prerendered successfully. The production build, lint check, and TypeScript check pass.

The sitemap, robots handler, production `metadataBase`, per-page canonicals, and Open Graph URLs are now implemented. All 13 public pages returned 200 in the local production-build crawl, and public HTTP checks observed the apex deployment with the expected host redirects. Structured-data validation, field Core Web Vitals, and search-engine verification still need independent confirmation before launch.

## Findings

### 1. Code-generated sitemap validation — PASS locally; deployed-domain check pending

**Resolution:** `app/sitemap.ts` uses `MetadataRoute.Sitemap` and the explicit public-route inventory in `lib/seo.ts`. `/sitemap.xml` returned 200 with valid XML and exactly 13 absolute `https://qrstud.com` URLs. Editorial `lastModified` dates are deterministic (`2026-10-08`), not generated from the crawl clock. Next.js prerenders this code-generated metadata route; request-time generation is not needed for this static site.

**Original evidence (before fix):** No `app/sitemap.ts`, `app/sitemap.js`, or `app/sitemap.xml` existed. A production-server check returned `404` for `/sitemap.xml`.

**Required implementation:** Add `app/sitemap.ts` using `MetadataRoute.Sitemap`. It should include the current public routes:

- `https://qrstud.com/`
- `https://qrstud.com/bulk-qr-code-generator`
- `https://qrstud.com/bulk-qr-code-generator-from-excel`
- `https://qrstud.com/about`
- `https://qrstud.com/privacy`
- `https://qrstud.com/contact`
- `https://qrstud.com/guides`
- `https://qrstud.com/guides/how-to-make-qr-codes-in-bulk`
- `https://qrstud.com/guides/qr-code-print-size`
- `https://qrstud.com/guides/qr-code-error-correction`
- `https://qrstud.com/best-bulk-qr-code-generators`
- `https://qrstud.com/bulk-barcode-and-qr-code-generator`
- `https://qrstud.com/bulk-vcard-qr-code-generator`

Each entry should use the absolute production URL and include a deterministic `lastModified` date. `changeFrequency` may also be supplied where useful. Do not include routes that are not implemented or planned for a later phase.

**PRD alignment:** The PRD requires `app/sitemap.ts` in §6.2, defines the sitemap pattern in §6.3, and requires sitemap coverage in §7 and Appendix C.

### 2. robots.txt validation — PASS locally; deployed-domain check pending

**Resolution:** `app/robots.ts` returned 200 at `/robots.txt`, with `User-Agent: *`, `Allow: /`, and `Sitemap: https://qrstud.com/sitemap.xml`. It adds no crawler-specific exclusions, including for AI retrieval bots.

**Original evidence (before fix):** No `app/robots.ts`, `app/robots.js`, or `app/robots.txt` existed. A production-server check returned `404` for `/robots.txt`.

**Required implementation:** Add `app/robots.ts` that allows all user agents, keeps AI retrieval crawlers unblocked, and references:

`https://qrstud.com/sitemap.xml`

There are currently no API routes. If `/api/` routes are added later, disallow `/api/` unless a particular endpoint is intentionally crawlable.

**Note:** The `noindex` metadata observed on the missing-route 404 response is Next.js’s normal behavior for a 404 page. No global source-level `noindex` rule was found.

**PRD alignment:** The PRD requires robots in §6.2, defines the expected behavior in §6.3, and explicitly says not to block AI retrieval crawlers in §5.6.

### 3. Layout metadata and canonical consistency — PASS locally

**Resolution:** Root metadata sets `metadataBase` to `https://qrstud.com`. Each of the 13 public page metadata exports uses `pageMetadata()` or its `articleMetadata()` wrapper for its own canonical and matching Open Graph URL/title/description. Rendered production HTML contained exactly one self-canonical per page. The root layout has no home canonical for child pages to inherit. Next.js normalizes the root canonical to `https://qrstud.com`; this and the sitemap's `https://qrstud.com/` resolve to the same root URL.

**Original evidence (before fix):** `app/layout.tsx:13–16` defined the root metadata object without `metadataBase`.

Original canonical coverage recorded during the initial audit:

- `app/about/page.tsx:9` — relative canonical present
- `app/privacy/page.tsx:9` — relative canonical present
- `app/contact/page.tsx:9` — relative canonical present
- `app/page.tsx` — canonical missing
- `app/bulk-qr-code-generator/page.tsx` — canonical missing
- `app/bulk-qr-code-generator-from-excel/page.tsx` — canonical missing
- `app/guides/page.tsx` — canonical missing
- `app/guides/how-to-make-qr-codes-in-bulk/page.tsx` — canonical missing
- `app/guides/qr-code-print-size/page.tsx` — canonical missing
- `app/guides/qr-code-error-correction/page.tsx` — canonical missing
- `app/best-bulk-qr-code-generators/page.tsx` — canonical missing
- `app/bulk-barcode-and-qr-code-generator/page.tsx` — canonical missing
- `app/bulk-vcard-qr-code-generator/page.tsx` — canonical missing

**Required implementation:** Set the root metadata base to `new URL("https://qrstud.com")`, then provide one canonical URL for every indexable page. The home page, primary tool pages, guide pages, comparison page, and any public concept pages must not be omitted.

**PRD alignment:** This is required by the `metadataBase` example in §6.3 and the per-page canonical definition of done in §7 and Appendix C.

### 4. True SSG and `generateStaticParams` — PASS

**Evidence:** There are no dynamic route folders such as `[slug]` in the current `app/` tree, so `generateStaticParams()` is not currently required.

The verified `next build` output marked the application routes as static:

```text
○ /
○ /about
○ /best-bulk-qr-code-generators
○ /bulk-barcode-and-qr-code-generator
○ /bulk-qr-code-generator
○ /bulk-qr-code-generator-from-excel
○ /bulk-vcard-qr-code-generator
○ /contact
○ /guides
○ /guides/how-to-make-qr-codes-in-bulk
○ /guides/qr-code-error-correction
○ /guides/qr-code-print-size
○ /privacy
```

The static build generated successfully. If guides are later added under `app/guides/[slug]/page.tsx`, that route must export `generateStaticParams()` for all build-time guide paths.

### 5. Build configuration and Vercel compatibility — PASS, conditional on SEO fixes

**Evidence:** `next.config.ts` contains no custom headers, redirects, rewrites, authentication wall, `noindex` rule, or trailing-slash override. No `middleware.*`, `proxy.*`, or `vercel.json` files were found. `package.json` uses the normal Next.js build/start scripts.

Checks completed successfully:

- `npm run build`
- `npm run lint`
- `npm run typecheck`

The current configuration is compatible with a GitHub-to-Vercel deployment. Vercel domain configuration still needs to enforce the preferred host and HTTPS redirects for `qrstud.com` before launch.

## Launch checklist

- [x] Add `app/sitemap.ts` with all current public routes
- [x] Add `app/robots.ts` referencing `https://qrstud.com/sitemap.xml`
- [x] Add production `metadataBase` to `app/layout.tsx`
- [x] Add self-canonicals and Open Graph URLs to all 13 public pages
- [x] Confirm legal-page canonicals resolve to `https://qrstud.com/...` in the rendered local production build
- [x] Check internal page links, section anchors, and sample-download destinations locally
- [x] Connect the GitHub repository to Vercel
- [x] Add `qrstud.com` as the Vercel production domain
- [x] Configure the preferred host and HTTPS redirects
- [x] Verify `/sitemap.xml` and `/robots.txt` on the deployed domain
- [ ] Submit the sitemap in Google Search Console and Bing Webmaster Tools
- [ ] Run URL Inspection on the home page and primary tool pages
- [ ] Validate structured data and mobile Core Web Vitals after deployment

## Internal linking verification

- Fixed the home-page **Explore the guides** card and desktop/mobile header **Guides** links: they now navigate to `/guides`, not `/#guides`.
- Home reading cards link to their actual bulk-generation, print-size, and error-correction articles.
- Bulk and spreadsheet guide CTAs link to the dedicated articles; genuine workspace/section anchors remain intact.
- Home **How privacy works** links to `/privacy`.
- Crawled 395 internal link occurrences across all 13 server-rendered public pages in the local production build: zero broken page/download destinations and zero missing fragment targets. Both CSV and XLSX sample downloads returned 200.
- Activated the home guide card in the browser at desktop and mobile widths and verified `/guides` and its visible heading.
- Regression checks in `tests/navigation.test.ts` cover home, desktop/mobile header, and tool-page link destinations. `tests/seo.test.ts` covers metadata wiring, route inventory, sitemap dates, and robots rules.
- Verification passed: `npm run lint`, `npm run typecheck`, `npm test` (43 tests), `npm run build`, and `git diff --check`.
- Saved third-party files under `Seo Guide/` are reference material, not application source; ESLint excludes that folder without changing its contents.

## Guide and article on-page SEO update

Applied the saved Backlinko on-page SEO reference to the guide hub, bulk-generation guide, print-size guide, error-correction guide, and bulk-generator comparison framework.

- Rewrote unique, topic-led titles, descriptions, H1s, introductions, and descriptive section headings.
- Added concise quick answers, practical examples, common questions, and contextual links to the actual tools and related guides.
- Added a readable shared article layout with an inline table of contents available at all breakpoints, visible QR Stud attribution, and a fixed update date of 8 October 2026.
- Added Article and BreadcrumbList JSON-LD matching the visible headline, introduction, breadcrumbs, and update date. Article Open Graph metadata preserves self-canonicals and uses an explicit modification date.
- Did not invent a named author, credentials, publication date, original scan-test results, or vendor rankings. The comparison remains a transparent decision checklist rather than a purported researched ranking.
- Linked primary DENSO WAVE references for the four-module quiet zone and L/M/Q/H codeword-restoration rates. Print-size arithmetic is explicitly illustrative, not a universal tested scanning minimum.
- Corrected guide-index card heading levels to H2 while keeping H3 for cards nested under an H2 elsewhere.
- Added regression coverage in `tests/article-seo.test.ts` and `tests/editorial-content.test.tsx` for metadata/schema, script escaping, visible copy, dates, sources, TOC targets, heading hierarchy, and factual caveats.

Verification of the combined local working tree:

- `npm run lint` and `npm run typecheck` passed.
- `npm test` passed all 172 tests in the final run, including concurrently added non-SEO tests; this count is not a claim that this SEO change authored the entire suite.
- `npm run build` passed and public pages remain statically prerendered.
- `vitest run --config vitest.production.config.mts` passed all 19 production-response tests: all 13 public pages, metadata, internal links/fragments, sitemap, robots, sample files, assets, static-route manifest, and normal 404/trailing-slash behavior.
- `git diff --check` passed.
- A fresh browser preview attempt timed out without opening a tab. Visual desktop/mobile inspection of this article revision, real-device checks, Google Rich Results testing, and production-domain validation are **not** verified by these automated checks.

Changes remain local; no additional commit, push, deployment, or search-engine submission was performed for this update.

## Conclusion

The code-level sitemap, robots, metadata, canonical, and internal-link findings are resolved and verified locally. The site should not be called fully launch-ready until these endpoints and metadata are checked on `https://qrstud.com`, production redirects are confirmed, and the remaining external launch checklist is completed. This update does not claim Search Console/Bing verification, indexing, Rich Results validation, or field Core Web Vitals.

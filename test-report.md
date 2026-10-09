# QR Stud Functionality Verification

**Date:** 8 October 2026  
**Scope:** Current workspace code, React interactions, local QR workflows, and the locally served production build.  
**Verdict:** The implemented core QR workflows pass the automated checks after two confirmed defects were fixed. This does not certify every browser, every device, or the live Vercel deployment.

## Final checks

| Command | Result |
| --- | --- |
| `npm test` | PASS — 172 tests across 14 suites |
| `npm run test:production` | PASS — fresh production build and 19 HTTP/integration checks |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `git diff --check` | PASS |

**Total:** 191 passing tests, with no failures or skips in these final runs. Counts include the existing suites and other concurrent workspace changes; not every test was newly added by this task.

## Functionality covered

| Area | Evidence and result |
| --- | --- |
| Paste input | Real React events: blank inputs disable actions; whitespace/empty lines are handled; example restoration and duplicate toggle work. |
| CSV/XLSX | Actual supplied CSV/XLSX files are parsed and passed through the spreadsheet UI into generation. Single-column CSV is also covered. |
| Column mapping | React interactions verify worksheet selection, QR-content column, optional filename column, row IDs, and reset behavior. |
| File controls | File-input and drag/drop events, sample replacement, busy states, malformed/unsupported input, and stale import results are covered. |
| Settings | Size, margin, correction, foreground/background and invalid setting boundaries are tested; setting changes invalidate prior results. |
| QR output | Real `qrcode` encoding and PNG bytes are decoded with `jsqr` to verify the original text. A test canvas substitutes for the native browser canvas only. |
| Downloads | Connected UI tests capture the download links, open actual JSZip archives, check names and image dimensions, and decode ZIP entries and selected PNGs. |
| Progress/cancel | React status/progress controls and hook lifecycle are tested, including abort, retry, late progress/results and resource cleanup. |
| Worker protocol | Fake Worker tests verify typed messages, batch-ID filtering, completion, errors, termination, abort-listener removal and capability fallback dispatch. |
| Privacy | Parser/connected-flow tests reject any `fetch` or XMLHttpRequest use during their local workflows. Untrusted formula-like/HTML values remain text. |
| Filename safety | Paths, device names, controls, collisions, existing suffixes, case differences and length-limit collisions are tested. |
| Navigation | Real React state and keyboard/click events verify mobile menu opening/closing. Production HTTP checks resolve internal links and fragment targets. |
| vCard | Real editing, serialization, mapped input and decoded regenerated contact PNG are covered. |
| Artwork | Decorative accessibility, reserved dimensions, real imported asset references, and production optimized image delivery are checked. |
| Public pages | All 13 public routes return HTTP 200, one H1, a title/description, a matching canonical/OpenGraph URL and server-rendered content. |
| Technical SEO | Production sitemap/robots responses, complete static prerender flags, genuine 404 behavior and permanent trailing-slash normalization are checked. Existing JSON-LD is parsed, not externally certified. |

## Confirmed defects fixed

### Valid single-column CSV rejected

- **File:** `lib/qr/import-file.ts`
- **Reproduction:** Upload `content\nhttps://example.com/a\n00123\n` as a CSV.
- **Before:** Papa Parse emitted `UndetectableDelimiter`; the importer incorrectly treated it as a malformed file.
- **Fix:** Ignore that advisory only when every parsed row has one column. Broken quotes and other parser errors remain rejected.
- **Regression:** `tests/qr-boundaries.test.ts` initially failed on the real importer; it now passes. `tests/qr-flow.test.tsx` also verifies the real upload-to-ZIP workflow and preservation of leading zeros.

### Editing a generated vCard retained the old QR/download

- **File:** `components/vcard/vcard-workspace.tsx`
- **Reproduction:** Generate Ada’s contact QR, then change the first name to Grace.
- **Before:** The old `ada-lovelace.png` remained available even though visible contact data changed.
- **Fix:** Key the generator by the serialized contact. Editing a contact remounts it, releases old results and aborts prior work. Generator options reset on contact edits as part of that remount.
- **Regression:** The connected-flow test initially failed because the old preview remained. It now verifies that the old image disappears and the subsequently downloaded PNG decodes to the new contact.

## New testing files and dependencies

- `vitest.config.mts` — alias/JSX setup, Node default, opt-in jsdom suites.
- `vitest.production.config.mts` — isolated production HTTP suite.
- `tests/setup.ts` — DOM matchers and cleanup.
- `tests/bulk-qr-tool.test.tsx` — actual React generator interactions.
- `tests/file-import.test.tsx` — file/mapping React interactions.
- `tests/site-components.test.tsx` — navigation, vCard, planned barcode and artwork checks.
- `tests/use-qr-batch.test.tsx` — batch lifecycle and resource cleanup.
- `tests/qr-worker.test.ts` — worker protocol boundaries.
- `tests/qr-boundaries.test.ts` — actual parser, settings and filename boundaries.
- `tests/qr-flow.test.tsx` — connected real-parser/encoder/ZIP flows.
- `tests/helpers/png-canvas.ts` — test canvas that produces real PNG bytes.
- `tests/production/site.test.ts` — starts an isolated local Next production server and shuts it down after checking routes/resources.
- `package.json` / `package-lock.json` — testing-only dependencies and `test:production` command.

Added development dependencies: React Testing Library, user-event, jest-dom, jsdom and its TypeScript types. The existing React, Next.js and Vitest versions were preserved.

## Important limitations and remaining work

1. **No native browser E2E certification in this run.** jsdom does not implement real layout, native file pickers/download managers, worker bundling execution, native canvas, or Safari behavior. Framework image/link boundaries are mocked in component suites; production delivery is independently tested over HTTP.
2. **Worker/canvas support still needs real-browser testing.** Worker protocol doubles test lifecycle behavior, not the emitted worker executing in Chrome or iOS Safari. The connected output tests use a software test canvas, not a native GPU/browser canvas.
3. **Mobile layout, zoom, contrast, screen-reader behavior and Core Web Vitals remain unmeasured.** Keyboard event checks are not a complete WCAG 2.2 AA audit.
4. **The soft batch limit is not yet performance-validated.** The PRD’s FR-8 requires measured device-safe guidance; small test fixtures cannot establish capacity for thousands of rows.
5. **Barcode generation is intentionally not implemented.** Tests confirm the concept UI says so and disables the format selection. This is not a working barcode exporter.
6. **vCard currently supports one contact.** Spreadsheet contact batches are still planned. SVG, logos, captions and PDF labels are also outside the current MVP.
7. **About/Privacy/Contact still need final operator/support details.** A working route does not mean an actual support channel has been configured.
8. **No live deployment audit was performed.** DNS, HTTPS/preferred-host redirects, Vercel protection settings, deployed worker behavior, Search Console indexing and external Rich Results validation still require live checks.

## Re-running the checks

From the repository root:

```bash
npm test
npm run test:production
npm run typecheck
npm run lint
```

`test:production` builds first and tests a temporary localhost server, so it does not require an existing dev server or fixed port. Keep private/user QR data out of test fixtures; the tests use synthetic sample payloads only.

**Next concrete step:** Run browser E2E checks in Chromium and WebKit/iOS Safari for file import, actual worker generation, PNG/ZIP downloads, cancellation/retry and mobile keyboard/layout behavior, then measure a realistic larger batch before setting the launch soft limit.

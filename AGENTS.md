<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project context and sources

- Read `prd.md` before planning or implementing features. It defines the product, priorities, routes, SEO requirements, and launch checklist.
- Preserve the generated Next.js instructions above. Verify framework APIs against the installed documentation, not assumptions or the PRD's illustrative code.
- This is an English-first, SEO-focused tools site. The first tool lets users paste a list or select CSV/XLSX data, preview QR codes, and download named PNGs in one ZIP.
- Setup is documentation-only for now: do not implement features, create application scaffolding, or install additional packages until the user asks to begin implementation.
- Preserve existing uncommitted work. Do not commit, deploy, or modify unrelated files without an explicit request.

## Stack and dependency policy

Existing foundation (keep the installed versions and configuration):

- Next.js 16.4.0 App Router, React/React DOM 19.3.0, strict TypeScript, Tailwind CSS 4, and ESLint 9.
- npm with `package-lock.json`; do not introduce another package manager or lockfile.
- Root-level `app/` and the `@/*` import alias. Keep the current Geist fonts unless the design calls for a change.
- The existing Next.js configuration enables Cache Components, Partial Prefetching, and a Tailwind Turbopack loader. Do not remove or replace these as incidental cleanup.

Planned choices from the stack discussion (not yet installed):

| Purpose                     | Choice                                                                |
| --------------------------- | --------------------------------------------------------------------- |
| QR encoding and rendering   | `qrcode`                                                              |
| ZIP creation                | `jszip`                                                               |
| CSV parsing                 | `papaparse`                                                           |
| Browser-side XLSX reading   | `read-excel-file`                                                     |
| Background batch processing | Native dedicated Web Worker with `postMessage()`                      |
| Unit/component testing      | Vitest and React Testing Library                                      |
| End-to-end testing          | Playwright                                                            |
| Content                     | Static React pages first; MDX when guides are introduced              |
| Deployment                  | Vercel initially; static export is optional, not currently configured |

- Add dependencies only for an authorized implementation slice; verify current browser APIs, worker compatibility, licences, bundle costs, and necessary TypeScript types first.
- Dynamically import heavy QR, ZIP, CSV, and XLSX libraries when needed, not into the initial page bundle.
- Provide a pre-generated sample XLSX file; do not ship an Excel-writing library just to offer a template.
- No backend API, database, authentication, payments, server-side uploads, or paid QR service is needed for the MVP. No Cloudflare Workers or service worker is needed for generation.

## Architecture and privacy

- Statically render public pages and explanatory content for crawlers. Keep the interactive generator in a small client component island.
- Use `components/tools/` for the tool UI, `lib/` for parsing/validation/filename utilities, and `workers/qr-generator.worker.ts` for batch generation when implementation starts. These are planned paths, not existing modules.
- Keep browser APIs out of server rendering and module-level server execution.
- All pasted content, input files, parsing, QR generation, and ZIP creation stay on the user's device. Never send payloads or file contents to a server, analytics, logs, or third parties.
- Do not automatically persist input data. Remembering non-sensitive settings is a later feature.
- Treat input as untrusted data: render it as text, never execute it, automatically fetch encoded URLs, or insert it as HTML.
- Sanitize filenames, prevent path traversal, and handle duplicates deterministically without overwriting ZIP entries. Revoke object URLs and release batch resources after use.
- Reserve tool/preview space to avoid layout shifts. No third-party scripts, ads, or chat widgets above the fold.

## Worker implementation contract (when authorized)

- Use one native dedicated browser worker for QR batches and ZIP creation; no worker package or hosted worker service is required.
- Define typed `postMessage()` messages for starting a batch, progress, per-row errors, completion, and fatal errors. Associate replies with a batch ID to ignore stale results.
- Keep DOM/UI work on the main thread. A worker has no `document` or normal HTML canvas.
- Before implementation, verify `qrcode`'s browser entry point and PNG rendering path. Do not assume its canvas API accepts `OffscreenCanvas`; if needed, render its encoded module matrix onto an `OffscreenCanvas` and export PNG blobs.
- Feature-detect the worker/canvas capabilities actually used. Provide a yielding, chunked main-thread fallback when needed; validate current evergreen browsers and iOS Safari.
- Show progress during generation and ZIP creation. Cancellation must stop work and discard partial results; terminating the worker and creating a fresh worker for the next batch is acceptable.
- Process sequentially or with bounded concurrency; avoid unbounded canvases, promises, or base64 copies. Transfer binary buffers where appropriate and release resources on cancel, completion, error, and unmount.
- Choose a friendly soft batch limit from measured performance and memory use, not an untested number. Do not promise literally unlimited browser capacity or add a signup gate.

## MVP scope and acceptance criteria

- Follow the P0 functional requirements in `prd.md` §4.2: paste/CSV/XLSX and drag-and-drop input, column mapping, optional filename column, validation, limited preview, total count, and optional de-duplication.
- Support PNG output, single-code downloads, and a ZIP of safely named files; size, margin, error correction, and foreground/background options; progress, cancel, sample CSV/XLSX, and a try-example action.
- Excel support initially means `.xlsx`, not legacy `.xls`. Make accepted formats explicit in the UI.
- First end-to-end implementation slice: paste several lines, preview valid codes, and download a named PNG ZIP locally with progress and cancel. Add CSV/XLSX next; this order does not remove them from the MVP.
- Logos, SVG, captions, PDF labels, vCard/Wi-Fi helpers, Google Sheets-specific input, remembered settings, barcodes, and PWA support are later phases. Do not imply those features exist in launch content before implementation.
- Target WCAG 2.2 AA: labelled controls, keyboard access, visible focus, accessible errors/status updates, sufficient contrast, resizing, and responsive layouts. Larger tap targets in `guide.md` are project preferences, not a blanket statement of the WCAG AA minimum.

## Pages and SEO

- Phase 1 routes: `/`, `/bulk-qr-code-generator`, and About, Privacy, Contact pages. Add the Excel cluster and guides later according to the PRD; do not link to nonexistent pages.
- Set titles, descriptions, canonical URLs, one H1, descriptive internal links, breadcrumbs below home, sitemap, robots, and appropriate structured data. Keep explanatory content in server-rendered HTML.
- QR Stud is the chosen brand on `qrstud.com`; contact identity, analytics, and monetization are unresolved. Do not invent personal/company details, benchmark claims, or Search Console verification.
- Do not publish placeholder production canonical URLs or unfinished routes in the sitemap. Validate metadata and structured data before launch.
- Include the Denso Wave QR Code trademark attribution without implying affiliation.
- Core Web Vitals targets: LCP ≤ 2.5 seconds, INP ≤ 200 ms, CLS ≤ 0.1 at the mobile 75th percentile. Distinguish lab checks from post-launch field data.

## Development commands and verification

Run commands from the repository root, using npm and the installed local tools:

| Task                          | Command                                                | Notes                                                           |
| ----------------------------- | ------------------------------------------------------ | --------------------------------------------------------------- |
| Install existing dependencies | `npm ci`                                               | Only when needed; not performed during documentation-only setup |
| Development server            | `npm run dev`                                          | Normally `http://localhost:3000`; use the actual reported port  |
| Lint                          | `npm run lint`                                         | Existing ESLint script                                          |
| Typecheck                     | `./node_modules/.bin/tsc --noEmit --incremental false` | No dedicated npm typecheck script yet                           |
| Production build              | `npm run build`                                        | Existing Next.js script                                         |
| Serve production build        | `npm run start`                                        | Requires a successful build                                     |

- After code changes, run the smallest meaningful tests and applicable lint/typecheck/build checks. Never report an unrun check as passed.
- **Execution environment**: Run terminal commands directly in the host user environment (`BypassSandbox: true`) for builds, tests, git operations, and package management to avoid artificial sandbox restrictions (such as blocked IPC sockets used by Turbopack loaders or blocked Google Fonts network fetches).
- No unit, component, or E2E test runner is installed yet. Add tests with the authorized implementation slice; cover parsing edge cases, duplicate/path-like filenames, QR validity, ZIP contents, progress/cancel, privacy, and mobile/keyboard behavior.
- Setup baseline (8 Oct 2026): Node v26.3.0 and npm 11.16.0 available; installed dependencies resolved; lint, typecheck, and production build passed on the existing starter. This does not validate the unimplemented tool.
- Remaining preparation: user authorization to start implementation, verification of the worker PNG path and bundling, and runtime alignment with the eventual deployment host. Do not silently change Node or package versions.

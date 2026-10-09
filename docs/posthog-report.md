PostHog setup report
PostHog browser analytics, error tracking, focused workflow Logs, and a starter dashboard were added to the Next.js QR-generator application.

⚠️ Needs your attention

A complete production build has not run: another Next.js build process held the build lock before compilation.
No instrumented event or log delivery has been observed in PostHog yet; static checks do not prove ingestion.
Installed and initialized
Installed posthog-js ^1.438.6 and recorded it in package.json and package-lock.json.
Added one browser SDK initialization in instrumentation-client.ts, the Next.js 16.4 client initialization point. It uses NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN and NEXT_PUBLIC_POSTHOG_HOST.
The required public environment-variable names are documented in .env.example and were verified as configured locally. The actual values are not included in this report.
Default autocapture and session recording remain enabled. Exception capture is enabled.
No server SDK was installed: the run found no route handlers or API files requiring server-side tracking.
No Content Security Policy was found during setup, so no CSP directives were changed.
Events instrumented
These event call sites were verified in source. Event delivery has not been observed in PostHog.

Event What it measures File
qr_batch_generated A QR batch finishes generating from pasted, uploaded, or mapped rows. components/tools/bulk-qr-tool.tsx
qr_png_downloaded An individual QR PNG download from a completed batch. components/tools/bulk-qr-tool.tsx
qr_zip_downloaded A ZIP download containing a QR batch. components/tools/bulk-qr-tool.tsx
spreadsheet_imported A CSV or Excel spreadsheet is successfully processed locally. components/tools/file-import.tsx
spreadsheet_sample_loaded The example spreadsheet workflow is loaded. components/tools/file-import.tsx
spreadsheet_rows_mapped Mapped spreadsheet rows are confirmed for QR generation. components/tools/file-import.tsx
vcard_qr_generated A vCard QR code finishes generating locally. components/vcard/vcard-workspace.tsx
vcard_qr_downloaded A generated vCard QR PNG is downloaded. components/vcard/vcard-workspace.tsx
The event contract intentionally excludes QR payloads, spreadsheet filenames/content/headers, and vCard/contact data.

Identification
User identification was intentionally skipped. The application has no accounts, authentication, registration, session boundary, backend API routes, or stable application user ID. Adding identify() would have required inventing an identity. The browser SDK's anonymous distinct ID continues to associate events and exceptions with the anonymous browser session.

If a durable authentication feature is introduced later, identify once a verified stable user ID is available, and reset on logout or direct account switch. Do not derive identity from QR input, filenames, contact fields, email, or display name.

Error tracking
Added app/global-error.tsx, the App Router global error boundary.
It reports errors intercepted by that boundary with posthog.captureException(error).
This complements browser exception autocapture configured in instrumentation-client.ts.
The code path was verified by source review; no production exception delivery has been observed.

AI Observability
AI Observability was not configured because the repository contains no runtime LLM provider, framework, model invocation, or application API call path to instrument. No AI Observability dependency or source change was added.

Logs
Configured native browser PostHog Logs for service qrcoder-web without adding a server exporter or forwarding existing console/application logs. The integration emits three structured INFO records only at successful workflow boundaries: QR batch generation, spreadsheet import, and vCard QR generation. All exported attributes are non-sensitive operational metadata; QR payloads, filenames, spreadsheet content, contact data, request bodies, and secrets are excluded.

Trigger Generate QR codes in the bulk QR tool to produce qr batch generated, then find it in PostHog Logs filtered to service qrcoder-web. Delivery has not yet been observed. To export existing browser console loggers later, explicitly add captureConsoleLogs: true to the existing PostHog logs configuration after a full console-output privacy audit; it is intentionally off now.

Dashboard
Created Analytics basics (wizard) with five attached, wizard-tagged insights:

Batch QR generation-to-download funnel
Spreadsheet import-to-mapped-rows-to-generation funnel
vCard generation-to-download funnel
QR download volume over time
Completed QR workflow volume over time
The saved insight definitions executed successfully. At creation time, the three funnels returned no data and the two 30-day trends returned zeroes, as no newly instrumented events had been observed yet. No alerts or subscriptions were created.

Verification and unresolved build conflict
npm install completed with the declared dependency set current.
npm run typecheck passed with no diagnostics.
npm run lint passed with no diagnostics.
npm run build started Next.js 16.4.0 and loaded local environment configuration, but did not reach compilation because it exited with: Another next build process is already running.
This is an unresolved environmental build-lock conflict, not an integration compile failure. If left unresolved, a full production compile cannot be verified before release.

Next steps
Exercise each QR, spreadsheet, and vCard workflow in a normal browser session, then confirm the matching events appear in PostHog.
Trigger a controlled client error in a safe non-production environment and verify it appears in Error Tracking.
Generate a QR batch and confirm the qr batch generated INFO record appears in Logs under service qrcoder-web.
Resolve the concurrent Next.js build process, then rerun the production build.
Before you merge

Run a full production build after resolving the concurrent-build lock, and fix any lint or type errors introduced by the integration. Review instrumentation-client.ts and app/global-error.tsx if the build reports an integration-related error.

Run the full test suite; review the instrumented handler call sites in components/tools/bulk-qr-tool.tsx, components/tools/file-import.tsx, and components/vcard/vcard-workspace.tsx for any mocks or fixtures that need updates.

Confirm NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN and NEXT_PUBLIC_POSTHOG_HOST are present in .env.example, any monorepo/bootstrap scripts, and every deployment environment—not only local .env.local.

If production ships minified browser bundles, configure source-map upload in CI so error stack traces de-minify. See PostHog source maps documentation.

If a Content-Security-Policy is added later, load the app and check the browser console for violations that could block SDK delivery.

Trigger Generate QR codes in components/tools/bulk-qr-tool.tsx and confirm the emitted qr batch generated INFO record reaches PostHog Logs with service qrcoder-web and INFO severity.

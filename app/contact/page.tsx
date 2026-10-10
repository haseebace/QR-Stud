import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/site/structured-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/contact",
  "Help and Contact | QR Stud",
  "Troubleshoot QR imports, browser generation, downloads, and scanning. See what privacy-safe details are useful when reporting an issue with QR Stud.",
);

export default function ContactPage() {
  return (
    <main
      id="main-content"
      className="bg-[var(--surface-canvas)] text-[var(--text-primary)]"
    >
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Help and Contact for QR Stud",
          description: metadata.description,
        }}
      />
      <div className="mx-auto flex w-full max-w-[960px] flex-col gap-8 px-6 py-8 lg:gap-12 lg:px-16 lg:py-12">
        <header className="flex flex-col gap-4">
          <nav
            aria-label="Breadcrumb"
            className="text-base leading-6 text-[var(--text-secondary)]"
          >
            <ol className="flex min-h-12 flex-wrap items-center gap-x-2">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-12 items-center hover:underline"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Help and Contact</li>
            </ol>
          </nav>
          <h1 className="text-[32px] leading-10 font-bold lg:text-[57px] lg:leading-16">
            Help and Contact
          </h1>
          <p className="max-w-[72ch] text-base leading-6 text-[var(--text-secondary)]">
            Start with the checks below for common import, generation, download,
            and scanning problems. The tools run in your browser, so you can
            troubleshoot without needing to send your QR content or source file.
          </p>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            Last updated: <time dateTime="2026-10-10">10 October 2026</time>
          </p>
        </header>

        <article className="flex max-w-[72ch] flex-col gap-8 lg:gap-12">
          <section
            className="flex flex-col gap-2"
            aria-labelledby="choose-workflow"
          >
            <h2
              id="choose-workflow"
              className="text-[22px] leading-7 font-bold"
            >
              Choose the right workflow
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              For one value per line, use the{" "}
              <Link
                href="/bulk-qr-code-generator"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                bulk QR code generator
              </Link>
              . For a spreadsheet, use the{" "}
              <Link
                href="/bulk-qr-code-generator-from-excel"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                Excel and CSV workflow
              </Link>
              , choose the worksheet, map the QR content column, and optionally
              choose a file-name column.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="import-troubleshooting"
          >
            <h2
              id="import-troubleshooting"
              className="text-[22px] leading-7 font-bold"
            >
              If an import fails
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              Use a <code>.csv</code> or <code>.xlsx</code> file; legacy{" "}
              <code>.xls</code>
              files are not supported. Check that the file has a header row and
              at least one data row, repair malformed CSV quotes, and confirm
              that the mapped QR content cells are not empty. If a workbook has
              multiple sheets, select one with data before continuing.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="generation-troubleshooting"
          >
            <h2
              id="generation-troubleshooting"
              className="text-[22px] leading-7 font-bold"
            >
              If generation or download is slow
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              Split a large batch into smaller groups, reduce the image size,
              and close other memory-heavy tabs. Check the generation progress
              and use Cancel if needed. A dense value may not fit the selected
              size; try a larger image or a stronger error-correction setting.
              The generator creates PNGs and a ZIP locally, so the browser must
              have enough memory for the selected batch.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="scan-troubleshooting"
          >
            <h2
              id="scan-troubleshooting"
              className="text-[22px] leading-7 font-bold"
            >
              If a code will not scan
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              Open the downloaded PNG and scan a sample before printing the
              whole batch. Keep a quiet zone of at least four modules, use
              strong foreground/background contrast, and avoid changing the
              image after download. If the payload is a URL, test the
              destination separately: scanning hands the request to the
              destination service, not to QR Stud.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="issue-details"
          >
            <h2 id="issue-details" className="text-[22px] leading-7 font-bold">
              Privacy-safe issue details
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              For help with QR Stud, email{" "}
              <a
                href="mailto:contact@qrstud.com"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                contact@qrstud.com
              </a>
              . When reporting an issue, include your browser and operating
              system, route, input type, file extension and approximate file
              size, row count, selected options, exact error text, and
              repeatable steps. Redact QR values, URLs with tokens, filenames,
              personal information, credentials, and private screenshots. The{" "}
              <Link
                href="/privacy"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                privacy page
              </Link>{" "}
              explains the current data handling.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

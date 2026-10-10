import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { StructuredData } from "@/components/site/structured-data";

export const metadata: Metadata = pageMetadata(
  "/about",
  "About QR Stud | Private QR Tools",
  "Learn what QR Stud covers, which bulk QR workflows are available, how browser limits affect output, and how QR batches are checked before download.",
);

export default function AboutPage() {
  return (
    <main
      id="main-content"
      className="bg-[var(--surface-canvas)] text-[var(--text-primary)]"
    >
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About QR Stud",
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
              <li aria-current="page">About</li>
            </ol>
          </nav>
          <h1 className="text-[32px] leading-10 font-bold lg:text-[57px] lg:leading-16">
            About QR Stud
          </h1>
          <p className="max-w-[72ch] text-base leading-6 text-[var(--text-secondary)]">
            QR Stud is a small set of free QR tools for turning everyday lists
            and spreadsheets into useful QR images. The first tool creates a
            batch of named QR codes from pasted text, CSV, or Excel while
            processing the work in your browser. For support, email{" "}
            <a
              href="mailto:contact@qrstud.com"
              className="font-bold text-[var(--action-primary)] underline underline-offset-4"
            >
              contact@qrstud.com
            </a>
            .
          </p>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            Last updated: <time dateTime="2026-10-10">10 October 2026</time>
          </p>
        </header>

        <article className="flex max-w-[72ch] flex-col gap-8 lg:gap-12">
          <section
            className="flex flex-col gap-2"
            aria-labelledby="focused-tools"
          >
            <h2 id="focused-tools" className="text-[22px] leading-7 font-bold">
              A focused independent tool site
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              QR Stud focuses on the practical step between a list and a set of
              QR images. It is presented as an independent tool site, without a
              published individual, company, or operator identity. The scope is
              deliberately narrow: create static QR image files in the browser,
              review them, and download them for your own use.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="local-by-design"
          >
            <h2
              id="local-by-design"
              className="text-[22px] leading-7 font-bold"
            >
              Local by design
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              QR content is parsed and generated on your device. The tools do
              not require an account or an email address, and your list is not
              uploaded for QR generation. Read the{" "}
              <Link
                href="/privacy"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                privacy page
              </Link>{" "}
              for processing, telemetry, and browser-storage details.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="available-workflows"
          >
            <h2
              id="available-workflows"
              className="text-[22px] leading-7 font-bold"
            >
              Available workflows
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              Use the{" "}
              <Link
                href="/bulk-qr-code-generator"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                bulk QR code generator
              </Link>{" "}
              for pasted lines, or map content from an{" "}
              <Link
                href="/bulk-qr-code-generator-from-excel"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                Excel or CSV file
              </Link>
              . Each workflow shows the rows, options, and output before you
              download a batch.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="current-output"
          >
            <h2 id="current-output" className="text-[22px] leading-7 font-bold">
              Current output and practical limits
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              The current generator creates PNG files, including one PNG at a
              time or a ZIP of a batch. It supports pasted values and CSV/XLSX
              imports, shared size, margin, colour, and error-correction
              options, plus optional de-duplication and column-based file names.
              SVG, logos, captions, PDF labels, and dynamic or trackable QR
              codes are outside the current tool. There is no promise of
              unlimited browser capacity: large batches depend on the device,
              browser memory, image size, and content density, so splitting a
              batch may be necessary.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="verification-principles"
          >
            <h2
              id="verification-principles"
              className="text-[22px] leading-7 font-bold"
            >
              How batches are checked
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              Inputs are trimmed, blank rows are skipped, and duplicate values
              can be removed. File names are sanitized and made unique, while
              rows that cannot be encoded are reported with their row number.
              Before printing, review a preview, open the downloaded PNG or ZIP,
              and scan a sample with a phone. The{" "}
              <Link
                href="/contact"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                Help and Contact page
              </Link>{" "}
              lists practical checks for import, generation, and scanning
              problems.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

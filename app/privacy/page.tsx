import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/site/structured-data";
import { pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/privacy",
  "Privacy | QR Stud",
  "See how QR Stud handles pasted content and spreadsheet files. QR generation, parsing, and ZIP creation happen locally in your browser.",
);

export default function PrivacyPage() {
  return (
    <main
      id="main-content"
      className="bg-[var(--surface-canvas)] text-[var(--text-primary)]"
    >
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              name: "QR Stud Privacy",
              description: metadata.description,
              url: `${SITE_URL}/privacy`,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: SITE_URL,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Privacy",
                  item: `${SITE_URL}/privacy`,
                },
              ],
            },
          ],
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
              <li aria-current="page">Privacy</li>
            </ol>
          </nav>
          <h1 className="text-[32px] leading-10 font-bold lg:text-[57px] lg:leading-16">
            Privacy
          </h1>
          <p className="max-w-[72ch] text-base leading-6 text-[var(--text-secondary)]">
            QR Stud is designed so pasted content and imported spreadsheet rows
            stay on your device while you create QR codes. The current tools
            work without an account.
          </p>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            Last updated: <time dateTime="2026-10-10">10 October 2026</time>
          </p>
        </header>

        <article className="flex max-w-[72ch] flex-col gap-8 lg:gap-12">
          <section
            className="flex flex-col gap-2"
            aria-labelledby="browser-processing"
          >
            <h2
              id="browser-processing"
              className="text-[22px] leading-7 font-bold"
            >
              Processing in your browser
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              The bulk generator parses pasted lines and the spreadsheet tool
              reads supported CSV or XLSX files in the browser. QR images and
              the ZIP download are rendered and assembled on your device. The
              tools do not send QR content, file contents, or generated images
              to a QR service or application server for generation.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="input-lifecycle"
          >
            <h2
              id="input-lifecycle"
              className="text-[22px] leading-7 font-bold"
            >
              Input, output, and browser storage
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              The current tools do not require an account or email address.
              Pasted values and imported files are held in the page while you
              work; the tool does not automatically persist them in localStorage
              or sessionStorage. Refreshing or closing the page can discard the
              current input and generated object URLs. QR codes and ZIPs are
              ordinary PNG and ZIP downloads, not encrypted files. Once you
              download them, they remain under your browser and operating
              system&apos;s download controls.
            </p>
          </section>

          <section className="flex flex-col gap-2" aria-labelledby="telemetry">
            <h2 id="telemetry" className="text-[22px] leading-7 font-bold">
              Optional telemetry
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              If the public PostHog project token and host are configured, the
              PostHog browser SDK is initialized. Its current configuration
              enables explicit product events and exception capture. The SDK may
              also collect its configured default browser telemetry; this code
              does not add a consent gate or custom masking policy. The explicit
              QR Stud events contain workflow labels, counts, and settings, not
              QR values, filenames, or uploaded file contents. PostHog
              configuration can change, and browser telemetry may observe parts
              of the interface, so do not enter sensitive data if telemetry is
              enabled.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="hosting-logs"
          >
            <h2 id="hosting-logs" className="text-[22px] leading-7 font-bold">
              Hosting and standard request data
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              Loading the site can create standard request records in the
              hosting and delivery systems, such as an IP address, timestamp,
              user agent, referrer, requested path, and response status. The
              project is configured for Vercel hosting, with Cloudflare DNS. The
              applicable retention period, legal operator, and any hosting-log
              disclosure are not specified by this page and require confirmation
              from the site operator.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="destination-visits"
          >
            <h2
              id="destination-visits"
              className="text-[22px] leading-7 font-bold"
            >
              Scanning a destination
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              QR Stud does not proxy or monitor the destination in a QR payload.
              When someone scans a code containing a URL, their device connects
              to that destination, and the destination operator may record the
              visit under its own privacy policy. This is separate from creating
              and downloading the QR image here.
            </p>
          </section>

          <section
            className="flex flex-col gap-2"
            aria-labelledby="privacy-questions"
          >
            <h2
              id="privacy-questions"
              className="text-[22px] leading-7 font-bold"
            >
              Questions and updates
            </h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              For practical troubleshooting, see the{" "}
              <Link
                href="/contact"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                Help and Contact page
              </Link>
              . Review the{" "}
              <Link
                href="/about"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                About page
              </Link>{" "}
              for the tool scope, or return to the{" "}
              <Link
                href="/bulk-qr-code-generator"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                bulk QR code generator
              </Link>{" "}
              to create a batch locally. For privacy questions, email{" "}
              <a
                href="mailto:contact@qrstud.com"
                className="font-bold text-[var(--action-primary)] underline underline-offset-4"
              >
                contact@qrstud.com
              </a>
              .
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

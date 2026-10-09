import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { StructuredData } from "@/components/site/structured-data";

export const metadata: Metadata = pageMetadata(
  "/privacy",
  "Privacy | QR Stud",
  "See how QR Stud handles pasted content and spreadsheet files. QR generation, parsing, and ZIP creation happen locally in your browser.",
);

export default function PrivacyPage() {
  return (
    <main id="main-content" className="bg-[var(--surface-canvas)] text-[var(--text-primary)]">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "PrivacyPolicy",
          name: "QR Stud Privacy",
          description: metadata.description,
        }}
      />
      <div className="mx-auto flex w-full max-w-[960px] flex-col gap-8 px-6 py-8 lg:gap-12 lg:px-16 lg:py-12">
        <header className="flex flex-col gap-4">
          <nav aria-label="Breadcrumb" className="text-base leading-6 text-[var(--text-secondary)]">
            <ol className="flex min-h-12 flex-wrap items-center gap-x-2">
              <li><Link href="/" className="inline-flex min-h-12 items-center hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Privacy</li>
            </ol>
          </nav>
          <h1 className="text-[32px] leading-10 font-bold lg:text-[57px] lg:leading-16">Privacy</h1>
          <p className="max-w-[72ch] text-base leading-6 text-[var(--text-secondary)]">
            QR Stud is designed so pasted content and imported spreadsheet rows
            stay on your device while you create QR codes. The current tools work
            without an account.
          </p>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">Last updated: <time dateTime="2026-10-08">8 October 2026</time></p>
        </header>

        <article className="flex max-w-[72ch] flex-col gap-8 lg:gap-12">
          <section className="flex flex-col gap-2" aria-labelledby="browser-processing">
            <h2 id="browser-processing" className="text-[22px] leading-7 font-bold">Processing in your browser</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              The bulk generator parses pasted lines and the spreadsheet tool reads supported CSV or XLSX files in the browser. QR images and the ZIP download are generated on your device. The tools do not send the QR content or imported file to a QR service or an application server.
            </p>
          </section>

          <section className="flex flex-col gap-2" aria-labelledby="not-collected">
            <h2 id="not-collected" className="text-[22px] leading-7 font-bold">What the current tools do not collect</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              The current tools do not require an account, request an email address,
              use analytics, or automatically save your input data. Avoid entering
              sensitive information on a public computer or in a file you share
              with someone else.
            </p>
          </section>

          <section className="flex flex-col gap-2" aria-labelledby="hosting-logs">
            <h2 id="hosting-logs" className="text-[22px] leading-7 font-bold">Hosting and standard request data</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              Opening a website can create standard request records such as an IP
              address, timestamp, user agent, and requested path in the hosting
              provider’s systems. The final production provider, retention period,
              and operator identity still need to be documented before launch.
            </p>
          </section>

          <section className="flex flex-col gap-2" aria-labelledby="browser-controls">
            <h2 id="browser-controls" className="text-[22px] leading-7 font-bold">Your browser controls the files</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              Imported files remain available to the page only while the browser
              session needs them. Closing or refreshing the page can discard the
              current batch. The generator does not upload, archive, or sync those
              files automatically.
            </p>
          </section>

          <section className="flex flex-col gap-2" aria-labelledby="privacy-questions">
            <h2 id="privacy-questions" className="text-[22px] leading-7 font-bold">Questions and updates</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              A public contact channel has not been configured yet. Review the <Link href="/about" className="font-bold text-[var(--action-primary)] underline underline-offset-4">About page</Link> for the current project status, or return to the <Link href="/bulk-qr-code-generator" className="font-bold text-[var(--action-primary)] underline underline-offset-4">bulk QR code generator</Link> to create a batch locally.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

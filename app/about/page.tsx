import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { StructuredData } from "@/components/site/structured-data";

export const metadata: Metadata = pageMetadata(
  "/about",
  "About QR Stud | Private QR Tools",
  "QR Stud makes practical QR tools for lists and spreadsheets. Learn how the browser-based bulk QR generator works and why processing stays local.",
);

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-[var(--surface-canvas)] text-[var(--text-primary)]">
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
          <nav aria-label="Breadcrumb" className="text-base leading-6 text-[var(--text-secondary)]">
            <ol className="flex min-h-12 flex-wrap items-center gap-x-2">
              <li><Link href="/" className="inline-flex min-h-12 items-center hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">About</li>
            </ol>
          </nav>
          <h1 className="text-[32px] leading-10 font-bold lg:text-[57px] lg:leading-16">About QR Stud</h1>
          <p className="max-w-[72ch] text-base leading-6 text-[var(--text-secondary)]">
            QR Stud is a small set of free QR tools for turning everyday lists and
            spreadsheets into useful QR images. The first tool creates a batch of
            named QR codes from pasted text, CSV, or Excel while processing the
            work in your browser.
          </p>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">Last updated: <time dateTime="2026-10-08">8 October 2026</time></p>
        </header>

        <article className="flex max-w-[72ch] flex-col gap-8 lg:gap-12">
          <section className="flex flex-col gap-2" aria-labelledby="focused-tools">
            <h2 id="focused-tools" className="text-[22px] leading-7 font-bold">A small, focused toolkit</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              The goal is simple: make the repetitive work between a spreadsheet
              and a set of QR images easier. The workflow is designed for event
              lists, inventory labels, classroom materials, product packaging, and
              other everyday batches.
            </p>
          </section>

          <section className="flex flex-col gap-2" aria-labelledby="local-by-design">
            <h2 id="local-by-design" className="text-[22px] leading-7 font-bold">Local by design</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              QR content is parsed and generated on your device. The tools do not
              require an account or an email address, and your list is not uploaded
              for QR generation. Read the <Link href="/privacy" className="font-bold text-[var(--action-primary)] underline underline-offset-4">privacy page</Link> for the current processing details.
            </p>
          </section>

          <section className="flex flex-col gap-2" aria-labelledby="start-here">
            <h2 id="start-here" className="text-[22px] leading-7 font-bold">Start with the tools</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              Use the <Link href="/bulk-qr-code-generator" className="font-bold text-[var(--action-primary)] underline underline-offset-4">bulk QR code generator</Link> for pasted lines, or map content from an <Link href="/bulk-qr-code-generator-from-excel" className="font-bold text-[var(--action-primary)] underline underline-offset-4">Excel or CSV file</Link>. Each workflow shows the rows, options, and output before you download a batch.
            </p>
          </section>

          <section className="flex flex-col gap-2" aria-labelledby="site-name">
            <h2 id="site-name" className="text-[22px] leading-7 font-bold">About the name</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              QR Stud is the site name. The service is currently presented as an
              independent tool site rather than as a named company or person.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

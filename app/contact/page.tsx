import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { StructuredData } from "@/components/site/structured-data";

export const metadata: Metadata = pageMetadata(
  "/contact",
  "Contact QR Studio",
  "Find the current contact status for QR Studio and learn how to use the free local QR generation tools.",
);

export default function ContactPage() {
  return (
    <main id="main-content" className="bg-[var(--surface-canvas)] text-[var(--text-primary)]">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact QR Studio",
          description: metadata.description,
        }}
      />
      <div className="mx-auto flex w-full max-w-[960px] flex-col gap-8 px-6 py-8 lg:gap-12 lg:px-16 lg:py-12">
        <header className="flex flex-col gap-4">
          <nav aria-label="Breadcrumb" className="text-base leading-6 text-[var(--text-secondary)]">
            <ol className="flex min-h-12 flex-wrap items-center gap-x-2">
              <li><Link href="/" className="inline-flex min-h-12 items-center hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Contact</li>
            </ol>
          </nav>
          <h1 className="text-[32px] leading-10 font-bold lg:text-[57px] lg:leading-16">Contact QR Studio</h1>
          <p className="max-w-[72ch] text-base leading-6 text-[var(--text-secondary)]">
            QR Studio is still being prepared for launch, and a public contact channel has not been configured yet. We will publish an official route here once the site operator and support process are confirmed.
          </p>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">Last updated: <time dateTime="2026-10-08">8 October 2026</time></p>
        </header>

        <article className="flex max-w-[72ch] flex-col gap-8 lg:gap-12">
          <section className="flex flex-col gap-2" aria-labelledby="contact-status">
            <h2 id="contact-status" className="text-[22px] leading-7 font-bold">Current contact status</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              There is no support email, form, or social inbox connected to this preview. Please do not submit personal information, private QR content, or credentials through an unverified channel claiming to represent QR Studio.
            </p>
          </section>

          <section className="flex flex-col gap-2" aria-labelledby="use-tools">
            <h2 id="use-tools" className="text-[22px] leading-7 font-bold">Use the tools</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              You can try the <Link href="/bulk-qr-code-generator" className="font-bold text-[var(--action-primary)] underline underline-offset-4">bulk QR code generator</Link> with pasted lines, or use the <Link href="/bulk-qr-code-generator-from-excel" className="font-bold text-[var(--action-primary)] underline underline-offset-4">Excel and CSV workflow</Link>. Both process your data locally in the browser.
            </p>
          </section>

          <section className="flex flex-col gap-2" aria-labelledby="future-support">
            <h2 id="future-support" className="text-[22px] leading-7 font-bold">When support is available</h2>
            <p className="leading-6 text-[var(--text-secondary)]">
              The published contact route will explain what information is useful for a bug report, how to request an accessibility improvement, and how to ask about the site. Until then, the <Link href="/privacy" className="font-bold text-[var(--action-primary)] underline underline-offset-4">privacy page</Link> describes the current data-handling approach.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

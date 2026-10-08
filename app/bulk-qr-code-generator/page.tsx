import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { BulkQrContent } from "@/components/content/bulk-qr-content";
import { BulkQrTool } from "@/components/tools/bulk-qr-tool";

export const metadata: Metadata = pageMetadata(
  "/bulk-qr-code-generator",
  "Free Bulk QR Code Generator – No Signup",
  "Create QR codes from a list, CSV, or Excel file. Preview your batch and download safely named PNGs in one ZIP. Free, private, and processed in your browser.",
);

export default function BulkQrPage() {
  return (
    <main id="main-content">
      <header className="flex flex-col gap-4 px-6 py-4 lg:px-16 lg:py-8">
        <nav aria-label="Breadcrumb" className="text-base leading-6 text-(--text-secondary)">
          <ol className="flex min-h-12 flex-wrap items-center gap-x-2">
            <li><Link href="/" className="inline-flex min-h-12 items-center hover:underline">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Bulk QR code generator</li>
          </ol>
        </nav>
        <h1 className="text-[32px] leading-10 font-bold text-(--text-primary)">Free Bulk QR Code Generator</h1>
        <p className="max-w-[640px] text-base leading-6 text-(--text-secondary)">
          Create QR codes in bulk from a list, CSV, or Excel file. Customize once, download every code in one ZIP. No signup needed.
        </p>
      </header>
      <section id="generator" aria-label="Bulk QR code generator" className="px-6 pb-6 lg:px-16 lg:pb-12">
        <BulkQrTool />
        <div className="mt-4 flex flex-col gap-4 text-sm leading-6 lg:mt-6 lg:flex-row lg:gap-8">
          <p className="flex-1 font-bold text-(--action-primary)">
            <span className="lg:hidden">Start with a </span><span className="hidden lg:inline">Need a starting point? Download a </span><a className="underline underline-offset-4" href="/samples/products.csv" download>sample CSV</a> or <a className="underline underline-offset-4" href="/samples/products.xlsx" download>Excel template</a>.
          </p>
          <p className="flex-1 text-(--text-secondary)">Large batches may need splitting. A tested, device-safe cap will be set before launch.</p>
        </div>
      </section>
      <BulkQrContent />
    </main>
  );
}

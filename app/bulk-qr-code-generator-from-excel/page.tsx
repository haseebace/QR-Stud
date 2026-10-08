import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { SpreadsheetContent } from "@/components/content/spreadsheet-content";
import { SpreadsheetQrTool } from "@/components/tools/spreadsheet-qr-tool";

export const metadata: Metadata = pageMetadata(
  "/bulk-qr-code-generator-from-excel",
  "Bulk QR Code Generator from Excel & CSV – Free",
  "Turn Excel XLSX or CSV rows into QR codes. Choose your worksheet, map content and file-name columns, and download a PNG ZIP with local browser processing.",
);

export default function SpreadsheetQrPage() {
  return (
    <main id="main-content">
      <header className="flex flex-col gap-4 px-6 py-4 lg:px-16 lg:py-8">
        <nav aria-label="Breadcrumb" className="text-base leading-6 text-(--text-secondary)">
          <ol className="min-h-12 lg:flex lg:flex-wrap lg:items-center lg:gap-x-2">
            <li className="inline"><Link href="/" className="hover:underline lg:inline-flex lg:min-h-12 lg:items-center">Home</Link></li>
            <li aria-hidden="true" className="inline px-2 lg:px-0">/</li>
            <li className="inline"><Link href="/bulk-qr-code-generator" className="hover:underline lg:inline-flex lg:min-h-12 lg:items-center">Bulk QR generator</Link></li>
            <li aria-hidden="true" className="inline px-2 lg:px-0">/</li>
            <li aria-current="page" className="inline">From Excel &amp; CSV</li>
          </ol>
        </nav>
        <h1 className="text-[32px] leading-10 font-bold text-(--text-primary) lg:text-[57px] lg:leading-16">Bulk QR Code Generator from Excel</h1>
        <p className="hidden text-base leading-6 text-(--text-secondary) lg:block">
          Make a QR code for each spreadsheet row. Map Excel or CSV columns to QR content and file names, then review your batch. Designed for local processing.
        </p>
        <p className="text-base leading-6 text-(--text-secondary) lg:hidden">
          Turn spreadsheet rows into named QR codes. Choose Excel or CSV, map your columns, and review the data locally.
        </p>
      </header>
      <section id="generator" aria-label="Excel and CSV QR code generator" className="px-6 pb-6 lg:px-16 lg:pb-12">
        <SpreadsheetQrTool />
      </section>
      <SpreadsheetContent />
    </main>
  );
}

import type { Metadata } from "next";
import { pageMetadata, toolStructuredData } from "@/lib/seo";
import Link from "next/link";
import { SpreadsheetContent } from "@/components/content/spreadsheet-content";
import { SpreadsheetQrTool } from "@/components/tools/spreadsheet-qr-tool";
import { StructuredData } from "@/components/site/structured-data";

export const metadata: Metadata = pageMetadata(
  "/bulk-qr-code-generator-from-excel",
  "Free Bulk QR Code Generator from Excel and CSV",
  "Turn Excel XLSX or CSV rows into QR codes in one batch. Map content and file-name columns, preview your rows, and download a PNG ZIP in your browser.",
  {
    path: "/og/qr-stud-bulk-qr-codes.jpg",
    alt: "Bulk QR code generator from Excel and CSV files",
    width: 1200,
    height: 630,
  },
);

export default function SpreadsheetQrPage() {
  return (
    <main id="main-content">
      <StructuredData
        data={toolStructuredData({
          path: "/bulk-qr-code-generator-from-excel",
          name: "Bulk QR Code Generator from Excel and CSV",
          description:
            "Turn Excel XLSX or CSV rows into QR codes in one batch in your browser.",
          breadcrumbs: [
            { name: "Home", path: "/" },
            {
              name: "Bulk QR code generator",
              path: "/bulk-qr-code-generator",
            },
            {
              name: "From Excel and CSV",
              path: "/bulk-qr-code-generator-from-excel",
            },
          ],
        })}
      />
      <header className="flex flex-col gap-4 px-6 py-4 lg:px-16 lg:py-8">
        <nav
          aria-label="Breadcrumb"
          className="text-base leading-6 text-(--text-secondary)"
        >
          <ol className="min-h-12 lg:flex lg:flex-wrap lg:items-center lg:gap-x-2">
            <li className="inline">
              <Link
                href="/"
                className="hover:underline lg:inline-flex lg:min-h-12 lg:items-center"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="inline px-2 lg:px-0">
              /
            </li>
            <li className="inline">
              <Link
                href="/bulk-qr-code-generator"
                className="hover:underline lg:inline-flex lg:min-h-12 lg:items-center"
              >
                Bulk QR generator
              </Link>
            </li>
            <li aria-hidden="true" className="inline px-2 lg:px-0">
              /
            </li>
            <li aria-current="page" className="inline">
              From Excel &amp; CSV
            </li>
          </ol>
        </nav>
        <h1 className="text-[32px] leading-10 font-bold text-(--text-primary) lg:text-[57px] lg:leading-16">
          Bulk QR Code Generator from Excel
        </h1>
        <p className="hidden text-base leading-6 text-(--text-secondary) lg:block">
          Turn an Excel or CSV spreadsheet into named QR codes in one batch. Map
          a content column, choose an optional file-name column, preview the
          rows, and download a PNG ZIP. Processing stays in your browser.
        </p>
        <p className="text-base leading-6 text-(--text-secondary) lg:hidden">
          Turn spreadsheet rows into named QR codes. Choose Excel or CSV, map
          your columns, and review the data in your browser.
        </p>
      </header>
      <section
        id="generator"
        aria-label="Excel and CSV QR code generator"
        className="px-6 pb-6 lg:px-16 lg:pb-12"
      >
        <SpreadsheetQrTool />
      </section>
      <SpreadsheetContent />
    </main>
  );
}

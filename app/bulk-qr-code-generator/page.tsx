import type { Metadata } from "next";
import { pageMetadata, toolStructuredData } from "@/lib/seo";
import Link from "next/link";
import { BulkQrContent } from "@/components/content/bulk-qr-content";
import { BulkQrTool } from "@/components/tools/bulk-qr-tool";
import { StructuredData } from "@/components/site/structured-data";

export const metadata: Metadata = pageMetadata(
  "/bulk-qr-code-generator",
  "Bulk QR Code Generator: Free, No Signup, ZIP Download",
  "Make hundreds of QR codes at once from a list, CSV or Excel file. Preview your batch, then download named PNGs in one ZIP. Free, no signup needed.",
  {
    path: "/og/qr-stud-bulk-qr-codes.jpg",
    alt: "Free bulk QR code generator with private, browser-based ZIP downloads",
    width: 1200,
    height: 630,
  },
);

export default function BulkQrPage() {
  return (
    <main id="main-content">
      <StructuredData
        data={toolStructuredData({
          path: "/bulk-qr-code-generator",
          name: "Free Bulk QR Code Generator",
          description:
            "Generate QR codes in bulk from a list, CSV, or Excel file in your browser.",
          breadcrumbs: [
            { name: "Home", path: "/" },
            {
              name: "Bulk QR code generator",
              path: "/bulk-qr-code-generator",
            },
          ],
        })}
      />
      <header className="flex flex-col gap-4 px-6 py-4 lg:px-16 lg:py-8">
        <nav
          aria-label="Breadcrumb"
          className="text-base leading-6 text-(--text-secondary)"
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
            <li aria-current="page">Bulk QR code generator</li>
          </ol>
        </nav>
        <h1 className="text-[32px] leading-10 font-bold text-(--text-primary)">
          Free Bulk QR Code Generator
        </h1>
        <p className="max-w-[640px] text-base leading-6 text-(--text-secondary)">
          Generate QR codes in bulk from a pasted list, CSV, or Excel workbook.
          Preview your batch, set shared options, and download safely named PNGs
          in one ZIP. Processing happens in your browser.
        </p>
      </header>
      <section
        id="generator"
        aria-label="Bulk QR code generator"
        className="px-6 pb-6 lg:px-16 lg:pb-12"
      >
        <BulkQrTool />
        <div className="mt-4 flex flex-col gap-4 text-sm leading-6 lg:mt-6 lg:flex-row lg:gap-8">
          <p className="flex-1 font-bold text-(--action-primary)">
            <span className="lg:hidden">Start with a </span>
            <span className="hidden lg:inline">
              Need a starting point? Download a{" "}
            </span>
            <a
              className="underline underline-offset-4"
              href="/samples/products.csv"
              download
            >
              sample CSV
            </a>{" "}
            or{" "}
            <a
              className="underline underline-offset-4"
              href="/samples/products.xlsx"
              download
            >
              Excel template
            </a>{" "}
            and replace the example rows.
          </p>
          <p className="flex-1 text-(--text-secondary)">
            Browser capacity depends on your device, image size, and payload
            length. Split a very large batch if generation becomes slow or your
            browser reports low memory.
          </p>
        </div>
      </section>
      <BulkQrContent />
    </main>
  );
}

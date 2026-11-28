import type { Metadata } from "next";
import { articleMetadata } from "@/lib/article-seo";
import { Archive, ListChecks, QrCode } from "lucide-react";
import {
  ArticlePage,
  GuideCallout,
  GuideStat,
  Checklist,
} from "@/components/content/editorial-page";

export const metadata: Metadata = articleMetadata(
  "/guides/how-to-make-qr-codes-in-bulk",
  "How to Make QR Codes in Bulk from a List, CSV or Excel",
  "Learn how to make QR codes in bulk from a list, CSV or Excel: map columns, check filenames, generate locally, and download named PNG files in one ZIP.",
  "2026-10-10",
);

export default function BulkHowToPage() {
  return (
    <ArticlePage
      artwork="batch"
      eyebrow="BULK QR WORKFLOW"
      title="How to make QR codes in bulk"
      current="How to make QR codes in bulk"
      parent={{ label: "Guides", href: "/guides" }}
      path="/guides/how-to-make-qr-codes-in-bulk"
      updatedDate="2026-10-10"
      description="To make QR codes in bulk, give each row one URL or text value, choose shared image settings, generate the batch, and download the PNG files in one ZIP. Use a filename column when you need each image to match a product or asset."
      summary="Prepare one value per row → map content and filenames → generate and review → download the ZIP and scan a printed sample. Processing stays in your browser."
      sources={[
        {
          label: "DENSO WAVE: the four-module quiet zone",
          href: "https://www.qrcode.com/en/howto/code.html",
        },
      ]}
      sections={[
        {
          id: "before-you-start",
          title: "Prepare one QR value per row",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                For a pasted list, put one complete URL or text value on each
                line. For CSV or Excel, use a header row, a content column, and
                an optional name column. Keep identifiers such as 00123 stored
                as text in Excel so leading zeroes survive the export.
              </p>
              <GuideCallout>
                QR Stud parses your source and creates the images and ZIP on
                your device. It does not upload your rows to a QR service.
                Scanning a URL later may open its destination website.
              </GuideCallout>
              <div className="grid gap-4 sm:grid-cols-3">
                <GuideStat
                  icon={ListChecks}
                  label="Input"
                  value="List or sheet"
                />
                <GuideStat icon={QrCode} label="Output" value="PNG files" />
                <GuideStat icon={Archive} label="Download" value="One ZIP" />
              </div>
            </>
          ),
        },
        {
          id: "sample-spreadsheet",
          title: "Try a CSV with content and filenames",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                The fictional product example below separates the destination
                from the image name. Download the{" "}
                <a
                  href="/samples/products.csv"
                  className="font-bold text-(--action-primary) underline"
                  download
                >
                  sample product CSV
                </a>{" "}
                or{" "}
                <a
                  href="/samples/products.xlsx"
                  className="font-bold text-(--action-primary) underline"
                  download
                >
                  sample product Excel workbook
                </a>
                , then replace the example.com addresses with your own
                destinations.
              </p>
              <pre className="overflow-x-auto rounded-2xl bg-(--surface-primary) p-4 text-sm leading-6">
                <code>
                  {
                    "product_name,url\nProduct A,https://example.com/a\nProduct B,https://example.com/b\nProduct C,https://example.com/c"
                  }
                </code>
              </pre>
              <p className="text-base leading-6 text-(--text-secondary)">
                In the{" "}
                <a
                  href="/bulk-qr-code-generator-from-excel"
                  className="font-bold text-(--action-primary) underline"
                >
                  Excel and CSV QR generator
                </a>
                , select the file, choose the worksheet if needed, map url to QR
                content, and map product_name to filenames. Select Continue to
                QR options after checking the mapped rows. The first generated
                file will be product-a.png; its QR code contains the URL, not
                the product name. Legacy .xls files are not supported.
              </p>
            </>
          ),
        },
        {
          id: "three-steps",
          title: "Generate, review, and download the batch",
          children: (
            <ol className="grid gap-4 lg:grid-cols-3">
              <li className="rounded-3xl bg-(--surface-primary) p-6">
                <p className="text-xs font-bold text-(--action-primary)">
                  01 / ADD
                </p>
                <h3 className="mt-3 text-[22px] leading-7 font-bold">
                  Paste or map rows
                </h3>
                <p className="mt-3 text-base leading-6 text-(--text-secondary)">
                  Paste your list, or import .csv/.xlsx and confirm the mapping.
                  Check the prepared item count and sample filenames before
                  continuing.
                </p>
              </li>
              <li className="rounded-3xl bg-(--surface-primary) p-6">
                <p className="text-xs font-bold text-(--action-primary)">
                  02 / GENERATE
                </p>
                <h3 className="mt-3 text-[22px] leading-7 font-bold">
                  Choose image settings
                </h3>
                <p className="mt-3 text-base leading-6 text-(--text-secondary)">
                  Choose size, margin, correction, and colours. Select Generate
                  and watch the image and ZIP progress. Cancel generation
                  discards the partial result and keeps your input and settings.
                </p>
              </li>
              <li className="rounded-3xl bg-(--surface-primary) p-6">
                <p className="text-xs font-bold text-(--action-primary)">
                  03 / EXPORT
                </p>
                <h3 className="mt-3 text-[22px] leading-7 font-bold">
                  Check real previews
                </h3>
                <p className="mt-3 text-base leading-6 text-(--text-secondary)">
                  The initial illustration is not your generated QR code. After
                  generation, inspect the limited real previews, review row
                  errors, and download a selected PNG or the full ZIP.
                </p>
              </li>
            </ol>
          ),
        },
        {
          id: "row-errors",
          title: "Handle duplicate values and filename collisions",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                The tool trims surrounding whitespace and skips empty content.
                Remove duplicate values is enabled by default: identical trimmed
                values become one code. Turn it off when two labels
                intentionally need the same destination.
              </p>
              <p className="text-base leading-6 text-(--text-secondary)">
                Duplicate filenames are a separate issue. If two different rows
                both use Product A as their name, they become product-a.png and
                product-a-2.png rather than overwriting each other. Names are
                cleaned for safe export; path-like names do not create ZIP
                folders.
              </p>
              <p className="text-base leading-6 text-(--text-secondary)">
                Malformed CSV files need their quotes or delimiters corrected
                before import. Content that cannot fit a QR code can produce a
                row error during generation. Compare the generated count with
                your intended labels, fix the reported rows, and regenerate
                before using the archive.
              </p>
            </>
          ),
        },
        {
          id: "quality-check",
          title: "Check destinations and print a sample",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                A valid image can still encode the wrong destination. Extract
                the ZIP, match filenames to source rows, and scan samples before
                printing the full batch. Use the{" "}
                <a
                  href="/guides/qr-code-print-size"
                  className="font-bold text-(--action-primary) underline"
                >
                  QR code print-size guide
                </a>{" "}
                to plan the final layout.
              </p>
              <Checklist
                items={[
                  "Leave at least four blank modules on every edge.",
                  "Use a dark foreground on a light background.",
                  "Test a printed sample at its intended size and distance.",
                  "Split large batches if your device runs low on memory.",
                ]}
              />
            </>
          ),
        },
        {
          id: "faq",
          title: "Bulk QR code questions",
          children: (
            <>
              <h3 className="text-[22px] leading-7 font-bold">
                Can I create the batch without a spreadsheet?
              </h3>
              <p className="text-base leading-6 text-(--text-secondary)">
                Yes. Use the{" "}
                <a
                  href="/bulk-qr-code-generator"
                  className="font-bold text-(--action-primary) underline"
                >
                  bulk QR code generator for pasted lists
                </a>
                . URL path segments can supply filenames; otherwise the tool
                uses row-based names. Use a spreadsheet when you need explicit
                names.
              </p>
              <h3 className="text-[22px] leading-7 font-bold">
                Can I edit a destination after downloading?
              </h3>
              <p className="text-base leading-6 text-(--text-secondary)">
                The encoded value in these static QR images cannot be edited. If
                that value changes, generate and distribute a new image. Content
                on an existing destination website can still change
                independently.
              </p>
              <h3 className="text-[22px] leading-7 font-bold">
                What happens if I cancel?
              </h3>
              <p className="text-base leading-6 text-(--text-secondary)">
                The partial batch is discarded. Your current input and settings
                remain available so you can adjust them and start again; there
                is no partial ZIP to download.
              </p>
            </>
          ),
        },
      ]}
      related={[
        {
          label: "Choose QR error correction levels",
          href: "/guides/qr-code-error-correction",
        },
        {
          label: "Compare bulk QR tools",
          href: "/best-bulk-qr-code-generators",
        },
      ]}
    />
  );
}

import Link from "next/link";
import {
  Barcode,
  FileSpreadsheet,
  Printer,
  QrCode,
  ScanLine,
} from "lucide-react";

const body = "text-base leading-6 text-(--text-secondary)";
const card = "rounded-3xl bg-(--surface-primary) p-6 lg:p-8";

export function BarcodeWorkspace() {
  return (
    <section
      aria-label="Barcode and QR format guide"
      className="rounded-3xl bg-(--surface-default) p-4 lg:p-8"
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-bold text-(--action-primary)">
            HOW TO CHOOSE
          </p>
          <h2 className="text-[22px] leading-7 font-bold">
            Match the code to the information and scanner.
          </h2>
          <p className={body}>
            This page explains barcode formats and points to the QR workflow
            that works today. It does not render or download linear barcodes.
            Choose a linear barcode when a retail or inventory system requires
            one; choose a QR code when the encoded value is a URL, contact card,
            or other text.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className={card}>
            <div className="flex items-center gap-3">
              <Barcode
                className="size-8 text-(--action-primary)"
                aria-hidden="true"
              />
              <h3 className="text-[22px] leading-7 font-bold">
                Linear barcodes
              </h3>
            </div>
            <p className={`mt-4 ${body}`}>
              Code 128 is a compact, general-purpose format for arbitrary
              alphanumeric identifiers. EAN-13 is a retail format: it normally
              carries 12 data digits plus a calculated check digit, and the
              number must be issued through the relevant product-number system.
              A scanner or point-of-sale system must support the chosen
              symbology.
            </p>
          </div>
          <div className={card}>
            <div className="flex items-center gap-3">
              <QrCode
                className="size-8 text-(--action-primary)"
                aria-hidden="true"
              />
              <h3 className="text-[22px] leading-7 font-bold">QR codes</h3>
            </div>
            <p className={`mt-4 ${body}`}>
              QR codes store more varied text in two dimensions and are a better
              fit for URLs, contact details, tickets, and instructions. The
              working QR tool accepts a pasted list, CSV, or XLSX file, previews
              rows, and exports named PNG files in a ZIP locally in the browser.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className={card}>
            <FileSpreadsheet
              className="size-8 text-(--action-primary)"
              aria-hidden="true"
            />
            <h3 className="mt-4 text-[22px] leading-7 font-bold">
              Use a list or spreadsheet
            </h3>
            <p className={`mt-3 ${body}`}>
              For QR output, put one value per line or map a content column in a
              CSV/XLSX file. An optional filename column gives each PNG a useful
              name. Empty and duplicate rows should be reviewed before export.
            </p>
          </div>
          <div className={card}>
            <Printer
              className="size-8 text-(--action-primary)"
              aria-hidden="true"
            />
            <h3 className="mt-4 text-[22px] leading-7 font-bold">
              Print a test first
            </h3>
            <p className={`mt-3 ${body}`}>
              Print one sample at the final physical size. Keep the quiet zone
              clear, use dark marks on a light background, and scan from the
              distance and device your audience will use.
            </p>
          </div>
          <div className={card}>
            <ScanLine
              className="size-8 text-(--action-primary)"
              aria-hidden="true"
            />
            <h3 className="mt-4 text-[22px] leading-7 font-bold">
              Check compatibility
            </h3>
            <p className={`mt-3 ${body}`}>
              A phone camera commonly reads QR codes, while a retail scanner may
              require a specific EAN or Code 128 symbology. Confirm the
              receiving system before producing labels in volume.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-3xl bg-(--surface-canvas) p-6 lg:p-8">
          <h3 className="text-[22px] leading-7 font-bold">
            Generate QR files now
          </h3>
          <p className={body}>
            The QR generator supports lists and spreadsheet input, PNG output, a
            single-code download, and a ZIP download for a batch. It runs
            locally; barcode encoding and barcode image downloads are not
            available in this workflow.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/bulk-qr-code-generator"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-(--action-primary) px-4 py-3 font-bold text-(--text-on-primary)"
            >
              Open QR generator
            </Link>
            <Link
              href="/bulk-qr-code-generator-from-excel"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl px-4 py-3 font-bold text-(--action-primary) underline"
            >
              Use CSV or XLSX input
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

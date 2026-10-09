import type { Metadata } from "next";
import Link from "next/link";
import { Barcode, Check, FileImage, QrCode, ScanLine } from "lucide-react";
import { BarcodeWorkspace } from "@/components/barcode/barcode-workspace";
import { Breadcrumbs, GuideCard } from "@/components/content/editorial-page";
import { StructuredData } from "@/components/site/structured-data";
import { articleMetadata, articleStructuredData } from "@/lib/article-seo";
import { ArtworkIcon } from "@/components/ui/artwork-icon";

export const metadata: Metadata = articleMetadata(
  "/bulk-barcode-and-qr-code-generator",
  "Barcode and QR Code Guide: Code 128, EAN, and QR",
  "Learn when to use Code 128, EAN-13, or QR codes, how to prepare values, and how to create local QR PNG ZIP files from lists, CSV, or XLSX.",
  "2026-10-10",
);

export default function BarcodePage() {
  return (
    <main
      id="main-content"
      className="bg-(--surface-canvas) text-(--text-primary)"
    >
      <StructuredData
        data={articleStructuredData({
          path: "/bulk-barcode-and-qr-code-generator",
          title: "Barcode and QR Code Guide: Code 128, EAN, and QR",
          description:
            "A practical guide to choosing Code 128, EAN-13, or QR codes and preparing local QR image exports.",
          current: "Barcode and QR code guide",
          updatedDate: "2026-10-10",
        })}
      />
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 py-8 lg:gap-12 lg:px-16 lg:py-12">
        <header className="flex flex-col gap-4">
          <Breadcrumbs current="Barcode and QR code guide" />
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_80px] items-center gap-x-4 gap-y-2 sm:gap-x-6">
            <p className="text-xs leading-4 font-bold text-(--action-primary)">
              FORMAT GUIDE
            </p>
            <ArtworkIcon
              name="barcode"
              size={80}
              className="col-start-2 row-start-1 sm:row-end-3"
            />
            <h1 className="col-span-2 min-w-0 text-[32px] leading-10 font-bold sm:col-span-1 sm:col-start-1 sm:row-start-2 lg:text-[57px] lg:leading-16">
              Barcode and QR code guide
            </h1>
          </div>
          <p className="max-w-[720px] text-base leading-6 text-(--text-secondary)">
            Compare linear barcode formats with QR codes, then choose a
            practical workflow for your data. This page is guidance: the site
            currently generates QR PNGs, while linear barcode encoding is not
            available.
          </p>
          <p className="text-sm text-(--text-secondary)">
            Updated <time dateTime="2026-10-10">10 October 2026</time>
          </p>
        </header>

        <div className="flex gap-3 rounded-2xl bg-(--surface-primary) p-4 text-(--action-primary) lg:items-center lg:p-6">
          <ScanLine className="size-6 shrink-0" aria-hidden="true" />
          <p className="text-base leading-6">
            <strong>Need a working export?</strong> Use the local QR workflow
            for list, CSV, or XLSX input and named PNG files in a ZIP. Linear
            barcode previews and downloads are not provided here.
          </p>
        </div>

        <nav aria-label="Barcode page links" className="flex flex-wrap gap-2">
          {[
            ["workspace", "Format guide"],
            ["formats", "Format requirements"],
            ["printing", "Print and scan"],
            ["questions", "Questions"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={`#${href}`}
              className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)"
            >
              {label}
            </a>
          ))}
        </nav>

        <div id="workspace">
          <BarcodeWorkspace />
        </div>

        <section id="formats" className="flex flex-col gap-6">
          <h2 className="text-[32px] leading-10 font-bold">
            Format requirements at a glance
          </h2>
          <div className="grid gap-4 lg:grid-cols-3">
            <GuideCard
              icon={Barcode}
              title="Code 128"
              description="Use for general-purpose inventory or asset identifiers. Values can contain letters and numbers; the receiving scanner must support Code 128."
              href="#workspace"
              label="Review the format guide"
            />
            <GuideCard
              icon={FileImage}
              title="EAN-13"
              description="Use for retail product identifiers when you have an assigned number. EAN-13 validates digit length and a check digit; it is not a free-form label format."
              href="#questions"
              label="Read the requirements"
            />
            <GuideCard
              icon={QrCode}
              title="QR codes"
              description="Use for URLs, contact cards, and other text. QR Stud currently accepts a list, CSV, or XLSX and produces PNG files or a ZIP locally."
              href="/bulk-qr-code-generator"
              label="Open QR generator"
            />
          </div>
        </section>

        <section id="printing" className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl bg-(--surface-default) p-6 lg:p-8">
            <h2 className="text-[22px] font-bold">
              Print and scan compatibility
            </h2>
            <p className="mt-3 text-base leading-6 text-(--text-secondary)">
              Test one image on the final stock before producing the full run.
              Preserve the quiet zone around QR codes, keep contrast high, and
              avoid stretching a raster PNG. For linear barcodes, confirm the
              scanner, symbology, print width, and minimum bar height with the
              inventory or point-of-sale system.
            </p>
          </div>
          <div className="rounded-3xl bg-(--surface-default) p-6 lg:p-8">
            <h2 className="text-[22px] font-bold">
              A practical QR batch checklist
            </h2>
            <ul className="mt-3 flex flex-col gap-2 text-base leading-6 text-(--text-secondary)">
              {[
                "Trim and review the source values.",
                "Map the content and optional filename columns.",
                "Generate PNGs and inspect the ZIP filenames.",
                "Scan a sample after printing at the intended size.",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <Check
                    className="mt-1 size-5 shrink-0 text-(--action-primary)"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="questions"
          className="rounded-3xl bg-(--surface-default) p-6 lg:p-8"
        >
          <h2 className="text-[32px] leading-10 font-bold">
            Barcode and QR questions
          </h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <details className="py-4">
              <summary className="font-bold">
                Can this page generate Code 128 or EAN-13 images?
              </summary>
              <p className="pt-3 text-base leading-6 text-(--text-secondary)">
                No. Linear barcode encoding and barcode downloads are not
                implemented. Use the guidance here to choose a format, or open
                the{" "}
                <Link
                  href="/bulk-qr-code-generator"
                  className="font-bold text-(--action-primary) underline"
                >
                  working QR generator
                </Link>{" "}
                for QR output.
              </p>
            </details>
            <details className="py-4">
              <summary className="font-bold">
                What is the difference between Code 128 and EAN-13?
              </summary>
              <p className="pt-3 text-base leading-6 text-(--text-secondary)">
                Code 128 is a flexible general-purpose symbology for
                identifiers. EAN-13 is a retail identifier with strict digit and
                check-digit requirements, so an arbitrary asset string is not a
                valid EAN-13 value.
              </p>
            </details>
            <details className="py-4">
              <summary className="font-bold">
                Can I create QR codes from CSV or XLSX?
              </summary>
              <p className="pt-3 text-base leading-6 text-(--text-secondary)">
                Yes. The current QR workflow can map a content column and
                optional filename column, preview rows, and download PNGs in a
                ZIP. Use the{" "}
                <Link
                  href="/bulk-qr-code-generator-from-excel"
                  className="font-bold text-(--action-primary) underline"
                >
                  CSV and XLSX workflow
                </Link>
                .
              </p>
            </details>
            <details className="py-4">
              <summary className="font-bold">
                Will every scanner read the same code?
              </summary>
              <p className="pt-3 text-base leading-6 text-(--text-secondary)">
                No. Scanner support, print quality, size, contrast, and the
                receiving system matter. Test the actual printed output with the
                device and software used in production.
              </p>
            </details>
          </div>
        </section>
      </div>
    </main>
  );
}

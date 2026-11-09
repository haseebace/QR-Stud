import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { GuideCard, Breadcrumbs } from "@/components/content/editorial-page";
import { ArtworkIcon } from "@/components/ui/artwork-icon";

export const metadata: Metadata = pageMetadata(
  "/guides",
  "QR Code Guides: Bulk Creation, Print Size and Correction",
  "Use practical QR code guides to create a batch from a list or spreadsheet, plan print size and quiet zones, and choose error correction before exporting.",
);

export default function GuidesPage() {
  return (
    <main
      id="main-content"
      className="bg-(--surface-canvas) text-(--text-primary)"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 py-8 lg:gap-12 lg:px-16 lg:py-12">
        <header className="flex flex-col gap-4">
          <Breadcrumbs current="Guides" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
            <ArtworkIcon name="guides" size={96} />
            <div className="flex min-w-0 flex-col gap-4">
              <p className="text-xs leading-4 font-bold text-(--action-primary)">
                PRACTICAL QR GUIDES
              </p>
              <h1 className="text-[32px] leading-10 font-bold lg:text-[57px] lg:leading-16">
                QR code guides for better batches.
              </h1>
            </div>
          </div>
          <p className="max-w-[640px] text-base leading-6 text-(--text-secondary)">
            These guides cover the decisions between your source list and
            finished label: mapping rows, naming files, choosing print
            dimensions, and checking error correction. Start with the bulk
            workflow, then review the settings before printing.
          </p>
        </header>
        <section className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-6">
          <GuideCard
            headingLevel={2}
            artwork="batch"
            title="How to make QR codes in bulk"
            description="Follow a sample CSV from content and filename mapping to progress, previews, and a named PNG ZIP."
            href="/guides/how-to-make-qr-codes-in-bulk"
            label="Follow the bulk QR workflow"
          />
          <div className="grid gap-4">
            <GuideCard
              headingLevel={2}
              artwork="printSize"
              title="QR code print size"
              description="Calculate illustrative print dimensions, protect the quiet zone, and test your final label."
              href="/guides/qr-code-print-size"
              label="Plan QR code print size"
            />
            <GuideCard
              headingLevel={2}
              artwork="correction"
              title="QR code error correction levels"
              description="Compare L, M, Q, and H, what their percentages mean, and the trade-off with density."
              href="/guides/qr-code-error-correction"
              label="Compare error correction levels"
            />
            <GuideCard
              headingLevel={2}
              title="QR code landing page checklist"
              description="Check redirects, HTTPS, speed, URL length and static vs dynamic codes before you print."
              href="/guides/qr-code-landing-page-checklist"
              label="Review landing page checklist"
            />
          </div>
        </section>
        <section className="flex flex-col gap-6">
          <h2 className="text-[32px] leading-10 font-bold">
            Choose the right starting point.
          </h2>
          <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            <GuideCard
              artwork="batch"
              title="Paste a list"
              description="For a quick batch when each line is already the QR content."
              href="/bulk-qr-code-generator"
              label="Open bulk generator"
            />
            <GuideCard
              artwork="spreadsheet"
              title="Use Excel or CSV"
              description="Map content and file-name columns before generating your export."
              href="/bulk-qr-code-generator-from-excel"
              label="Open spreadsheet tool"
            />
            <GuideCard
              artwork="privacy"
              title="Keep it local"
              description="Read the current privacy scope and what the browser does with your files."
              href="/privacy"
              label="Read privacy scope"
            />
          </div>
        </section>
      </div>
    </main>
  );
}

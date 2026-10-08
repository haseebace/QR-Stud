import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { GuideCard, Breadcrumbs } from "@/components/content/editorial-page";
import { ArtworkIcon } from "@/components/ui/artwork-icon";

export const metadata: Metadata = pageMetadata(
  "/guides",
  "QR Code Guides – Bulk Generation, Print Size & Error Correction",
  "Practical guides for making QR codes in bulk, choosing print sizes, and understanding QR error correction.",
);

export default function GuidesPage() {
  return <main id="main-content" className="bg-(--surface-canvas) text-(--text-primary)">
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 py-8 lg:gap-12 lg:px-16 lg:py-12">
      <header className="flex flex-col gap-4"><Breadcrumbs current="Guides" /><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6"><ArtworkIcon name="guides" size={96} /><div className="flex min-w-0 flex-col gap-4"><p className="text-xs leading-4 font-bold text-(--action-primary)">PRACTICAL QR READING</p><h1 className="text-[32px] leading-10 font-bold lg:text-[57px] lg:leading-16">Guides for better QR batches.</h1></div></div><p className="max-w-[640px] text-base leading-6 text-(--text-secondary)">Short, useful explanations for turning a list into a reliable batch of QR codes—then printing and checking the result.</p></header>
      <section className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-6">
        <GuideCard artwork="batch" title="How to make QR codes in bulk" description="A practical walkthrough from pasted lines or a spreadsheet to a named ZIP download." href="/guides/how-to-make-qr-codes-in-bulk" label="Read the workflow" />
        <div className="grid gap-4"><GuideCard artwork="printSize" title="QR code print size" description="Use quiet zones, contrast, and a real scan test before a full print run." href="/guides/qr-code-print-size" /><GuideCard artwork="correction" title="Error correction levels" description="Understand L, M, Q, and H without guessing which setting fits." href="/guides/qr-code-error-correction" /></div>
      </section>
      <section className="flex flex-col gap-6"><h2 className="text-[32px] leading-10 font-bold">Choose the right starting point.</h2><div className="grid gap-4 lg:grid-cols-3 lg:gap-6"><GuideCard artwork="batch" title="Paste a list" description="For a quick batch when each line is already the QR content." href="/bulk-qr-code-generator" label="Open bulk generator" /><GuideCard artwork="spreadsheet" title="Use Excel or CSV" description="Map content and file-name columns before generating your export." href="/bulk-qr-code-generator-from-excel" label="Open spreadsheet tool" /><GuideCard artwork="privacy" title="Keep it local" description="Read the current privacy scope and what the browser does with your files." href="/privacy" label="Read privacy scope" /></div></section>
    </div>
  </main>;
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Barcode, Check, FileImage, Layers, QrCode, ScanLine } from "lucide-react";
import { BarcodeWorkspace } from "@/components/barcode/barcode-workspace";
import { Breadcrumbs, GuideCard } from "@/components/content/editorial-page";
import { ArtworkIcon } from "@/components/ui/artwork-icon";

export const metadata: Metadata = pageMetadata(
  "/bulk-barcode-and-qr-code-generator",
  "Bulk Barcode and QR Code Generator – QR Studio",
  "Explore the planned bulk barcode workflow alongside the working local QR code generator.",
);
const border = "outline outline-1 -outline-offset-1 outline-(--border-subtle)";

export default function BarcodePage() {
  return <main id="main-content" className="bg-(--surface-canvas) text-(--text-primary)">
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 py-8 lg:gap-12 lg:px-16 lg:py-12">
      <header className="flex flex-col gap-4">
        <Breadcrumbs current="Barcode and QR generator" />
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_80px] items-center gap-x-4 gap-y-2 sm:gap-x-6">
          <p className="text-xs leading-4 font-bold text-(--action-primary)">CONCEPT / BARCODE WORKFLOW</p>
          <ArtworkIcon name="barcode" size={80} className="col-start-2 row-start-1 sm:row-end-3" />
          <h1 className="col-span-2 min-w-0 text-[32px] leading-10 font-bold sm:col-span-1 sm:col-start-1 sm:row-start-2 lg:text-[57px] lg:leading-16">Bulk barcode and QR code generator</h1>
        </div>
        <p className="max-w-[720px] text-base leading-6 text-(--text-secondary)">A planned workspace for teams that need barcodes and QR codes from the same list. QR generation works today; barcode encoding and label output are still being prepared.</p>
      </header>
      <div className="flex gap-3 rounded-2xl bg-(--surface-primary) p-4 text-(--action-primary) lg:items-center lg:p-6"><ScanLine className="size-6 shrink-0" aria-hidden="true"/><p className="text-base leading-6"><strong>What is available now?</strong> Use the local QR workflow for PNGs and ZIP exports. Barcode previews on this page are illustrative, not scannable output.</p></div><nav aria-label="Barcode page links" className="flex flex-wrap gap-2"><a href="#workspace" className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)">Workspace</a><a href="#formats" className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)">Formats</a><a href="#questions" className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)">Questions</a></nav><div id="workspace"><BarcodeWorkspace /></div><section id="formats" className="flex flex-col gap-6"><h2 className="text-[32px] leading-10 font-bold">Choose a format for the job.</h2><div className="grid gap-4 lg:grid-cols-3"><GuideCard icon={Barcode} title="Code 128" description="A flexible general-purpose barcode concept for inventory and asset values. Planned, not downloadable in this preview." href="#workspace" label="See planned workspace"/><GuideCard icon={FileImage} title="EAN and retail formats" description="Retail formats need format-specific validation and check digits. Planned for a later phase." href="#workspace" label="Review scope"/><GuideCard icon={QrCode} title="QR codes today" description="Use a list, CSV, or XLSX file to generate named QR PNGs locally now." href="/bulk-qr-code-generator" label="Open QR generator"/></div></section><section id="label-preparation" className="grid gap-4 lg:grid-cols-2"><div className={`rounded-3xl ${border} bg-(--surface-default) p-6 lg:p-8`}><Layers className="size-8 text-(--action-primary)" aria-hidden="true"/><h2 className="mt-4 text-[22px] font-bold">Prepare the list once.</h2><p className="mt-3 text-base leading-6 text-(--text-secondary)">The intended flow is a shared list, a chosen format, safe filenames, and a print-ready export. The actual barcode encoder and label-sheet output still need validation.</p></div><div className={`rounded-3xl ${border} bg-(--surface-default) p-6 lg:p-8`}><Check className="size-8 text-(--action-primary)" aria-hidden="true"/><h2 className="mt-4 text-[22px] font-bold">Test before production.</h2><p className="mt-3 text-base leading-6 text-(--text-secondary)">Whatever the format, verify a real printed sample at its intended size and distance before producing a full run.</p></div></section><section id="questions" className={`rounded-3xl ${border} bg-(--surface-default) p-6 lg:p-8`}><h2 className="text-[32px] leading-10 font-bold">Barcode questions</h2><div className="mt-6 grid gap-4 lg:grid-cols-2"><details className="border-b border-(--border-subtle) py-4"><summary className="font-bold">Can I download the barcode preview?</summary><p className="pt-3 text-base leading-6 text-(--text-secondary)">Not yet. The preview is illustrative while the encoder and validation work are planned.</p></details><details className="border-b border-(--border-subtle) py-4"><summary className="font-bold">Can I generate QR codes now?</summary><p className="pt-3 text-base leading-6 text-(--text-secondary)">Yes. Use the <Link href="/bulk-qr-code-generator" className="font-bold text-(--action-primary) underline">working bulk QR generator</Link>.</p></details></div></section>
    </div>
  </main>;
}

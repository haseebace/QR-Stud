import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ShieldCheck } from "lucide-react";
import { ArticlePage, GuideCallout, Checklist } from "@/components/content/editorial-page";

export const metadata: Metadata = pageMetadata(
  "/guides/qr-code-error-correction",
  "QR Code Error Correction Levels – L, M, Q & H",
  "Understand QR Code error correction levels L, M, Q, and H and choose a practical setting for a batch.",
);

export default function ErrorCorrectionPage() {
  return <ArticlePage artwork="correction" eyebrow="QR SETTINGS" title="QR Code error correction levels" current="QR code error correction" parent={{ label: "Guides", href: "/guides" }} description="Error correction lets a QR code remain readable when part of its pattern is dirty or damaged. Higher levels add resilience, but usually make the pattern denser."
    sections={[
      { id: "levels", title: "L, M, Q, and H", children: <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-2xl bg-(--surface-primary) p-4"><p className="text-2xl font-bold text-(--action-primary)">L</p><p className="mt-1 font-bold">Compact</p><p className="mt-2 text-sm leading-6 text-(--text-secondary)">The smallest recovery allowance. Useful when keeping the pattern compact is the priority.</p></div><div className="rounded-2xl bg-(--surface-primary) p-4"><p className="text-2xl font-bold text-(--action-primary)">M</p><p className="mt-1 font-bold">Balanced</p><p className="mt-2 text-sm leading-6 text-(--text-secondary)">A practical default for many clean, ordinary prints.</p></div><div className="rounded-2xl bg-(--surface-primary) p-4"><p className="text-2xl font-bold text-(--action-primary)">Q</p><p className="mt-1 font-bold">Resilient</p><p className="mt-2 text-sm leading-6 text-(--text-secondary)">More recovery for tougher surfaces or handling, with a denser pattern.</p></div><div className="rounded-2xl bg-(--surface-primary) p-4"><p className="text-2xl font-bold text-(--action-primary)">H</p><p className="mt-1 font-bold">Strongest</p><p className="mt-2 text-sm leading-6 text-(--text-secondary)">The highest recovery allowance and usually the densest visual result.</p></div></div> },
      { id: "choose", title: "How to choose", children: <><p className="text-base leading-6 text-(--text-secondary)">Start with M, then move higher if the code will be exposed to dirt, wear, glare, or a less controlled scanning environment. If the content is long, higher correction can increase density, so test the actual output rather than choosing H automatically.</p><GuideCallout icon={ShieldCheck}>Error correction does not replace contrast, quiet-zone space, or a real scan test. Treat it as one part of the print decision.</GuideCallout></> },
      { id: "test", title: "Pair correction with a scan test", children: <><Checklist items={["Generate one sample at the final output size.", "Print or place it where it will actually be used.", "Try the expected scanning distance and lighting.", "Choose the lowest level that meets the real requirement."]} /><a href="/bulk-qr-code-generator#options" className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-(--action-primary) px-4 py-3 font-bold text-(--text-on-primary)">Explore correction settings</a></> },
    ]}
    related={[{ label: "How to make QR codes in bulk", href: "/guides/how-to-make-qr-codes-in-bulk" }, { label: "QR code print size", href: "/guides/qr-code-print-size" }]} />;
}

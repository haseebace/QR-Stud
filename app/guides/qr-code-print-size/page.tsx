import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Camera, Ruler, ScanLine } from "lucide-react";
import { ArticlePage, Checklist, GuideCallout, GuideStat } from "@/components/content/editorial-page";

export const metadata: Metadata = pageMetadata(
  "/guides/qr-code-print-size",
  "QR Code Print Size – Quiet Zones, Contrast & Testing",
  "Plan QR code print size with quiet zones, contrast, camera distance, and a real-world scan test.",
);

export default function PrintSizePage() {
  return <ArticlePage artwork="printSize" eyebrow="PRINTING QR CODES" title="QR code print size: what to check" current="QR code print size" parent={{ label: "Guides", href: "/guides" }} description="There is no single safe size for every QR code. Density, contrast, printer quality, camera distance, and the quiet zone all affect the result."
    sections={[
      { id: "short-answer", title: "The short answer", children: <><p className="text-base leading-6 text-(--text-secondary)">Start with the final physical size and scan distance, not only the pixel size of the PNG. Keep the pattern crisp, leave clear space around it, and test a sample in the environment where people will scan it.</p><GuideCallout icon={Ruler}>The generator’s pixel setting controls image output. It does not promise a physical print size because printers and layouts scale images differently.</GuideCallout></> },
      { id: "quiet-zone", title: "Protect the quiet zone", children: <><p className="text-base leading-6 text-(--text-secondary)">The quiet zone is the blank space around the outside of the code. Keep at least four modules clear on every edge and avoid placing the code flush against a border, photo, or busy label.</p><div className="grid gap-4 sm:grid-cols-3"><GuideStat icon={Ruler} label="Edge space" value="4 modules" /><GuideStat icon={ScanLine} label="Pattern" value="Crisp" /><GuideStat icon={Camera} label="Proof" value="Real sample" /></div></> },
      { id: "contrast", title: "Use contrast before decoration", children: <><p className="text-base leading-6 text-(--text-secondary)">A dark foreground on a light background is the dependable starting point. Logos, captions, gradients, and low-contrast colour choices can reduce the margin for error and should be tested rather than assumed safe.</p><Checklist items={["Prefer dark pattern and light background.", "Avoid transparent or photographic backgrounds.", "Keep the code away from folds and curved surfaces.", "Check the final print under the lighting people will use."]} /></> },
      { id: "test", title: "Test at the intended size", children: <><p className="text-base leading-6 text-(--text-secondary)">Print one sample at the intended size and scan it from the expected distance with more than one current phone if the batch matters. Original scan-test data for this project is still pending, so no universal millimetre benchmark is claimed here.</p><a href="/bulk-qr-code-generator#print-tips" className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-(--action-primary) px-4 py-3 font-bold text-(--text-on-primary)">Open print tips in the generator</a></> },
    ]}
    related={[{ label: "Make QR codes in bulk", href: "/guides/how-to-make-qr-codes-in-bulk" }, { label: "Error correction levels", href: "/guides/qr-code-error-correction" }]} />;
}

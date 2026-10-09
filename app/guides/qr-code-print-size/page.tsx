import type { Metadata } from "next";
import { articleMetadata } from "@/lib/article-seo";
import { Camera, Ruler, ScanLine } from "lucide-react";
import {
  ArticlePage,
  Checklist,
  GuideCallout,
  GuideStat,
} from "@/components/content/editorial-page";

export const metadata: Metadata = articleMetadata(
  "/guides/qr-code-print-size",
  "QR Code Print Size: Pixels, Quiet Zones & a Test Checklist",
  "Plan QR code print size with pixel-to-mm examples, a four-module quiet zone, and a practical scan-test checklist before printing your full batch.",
  "2026-10-10",
);

export default function PrintSizePage() {
  return (
    <ArticlePage
      artwork="printSize"
      eyebrow="PRINTING QR CODES"
      title="QR code print size: pixels to paper"
      current="QR code print size"
      parent={{ label: "Guides", href: "/guides" }}
      path="/guides/qr-code-print-size"
      updatedDate="2026-10-10"
      description="QR code print size depends on the physical width, pattern density, quiet zone, printer, and scanning distance. Start with the final label dimensions, preserve the blank border, and test the actual print rather than relying on a universal minimum size."
      summary="Pixels alone do not set print size. Include four blank modules on each edge, keep modules crisp, and test the final physical label at its expected scanning distance."
      sources={[
        {
          label: "DENSO WAVE: quiet zones and QR code area calculations",
          href: "https://www.qrcode.com/en/howto/code.html",
        },
      ]}
      sections={[
        {
          id: "short-answer",
          title: "Choose physical size before PNG resolution",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                Set the image width in your label or page layout first. A PNG
                contains pixels; the layout determines how many millimetres they
                occupy. A longer payload or higher correction level can require
                more modules, so the same physical width may leave each square
                smaller.
              </p>
              <GuideCallout icon={Ruler}>
                The generator’s pixel setting controls the image output, not a
                guaranteed printed width. A higher-resolution PNG cannot
                compensate for placing the code too small in the final layout.
              </GuideCallout>
              <p className="text-base leading-6 text-(--text-secondary)">
                Use the{" "}
                <a
                  href="/guides/qr-code-error-correction"
                  className="font-bold text-(--action-primary) underline"
                >
                  error correction guide
                </a>{" "}
                to understand the resilience and density trade-off before fixing
                your label dimensions.
              </p>
            </>
          ),
        },
        {
          id: "pixels-to-size",
          title: "Convert image pixels to millimetres",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                For an image placed at a chosen effective pixels-per-inch value,
                printed width in mm = image width in pixels ÷ effective PPI ×
                25.4. This describes image placement; effective image PPI and a
                printer’s hardware DPI are different quantities.
              </p>
              <GuideCallout icon={Ruler}>
                Illustrative example: placing a 512-pixel PNG at 300 effective
                PPI gives 512 ÷ 300 × 25.4 ≈ 43.35 mm. Placing the same file at
                25 mm gives 512 ÷ (25 ÷ 25.4) ≈ 520 effective PPI. Neither
                calculation proves that it will scan.
              </GuideCallout>
              <p className="text-base leading-6 text-(--text-secondary)">
                If the PNG includes its quiet zone, those dimensions include the
                border. Check the final layout’s image-width setting and avoid
                stretching the square into a rectangle or cropping the edges.
              </p>
            </>
          ),
        },
        {
          id: "quiet-zone",
          title: "Include a four-module quiet zone on every edge",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                A module is one small square in the QR pattern. DENSO WAVE
                specifies a clear margin four modules wide on all four sides.
                Keep text, borders, photos, and other label content outside it.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <GuideStat icon={Ruler} label="Each edge" value="4 modules" />
                <GuideStat icon={ScanLine} label="Pattern" value="Crisp" />
                <GuideStat icon={Camera} label="Proof" value="Real print" />
              </div>
              <p className="text-base leading-6 text-(--text-secondary)">
                For an illustrative version 3 code with 29 modules across,
                four-module margins make the complete square 29 + 8 = 37 modules
                wide. If you choose 0.5 mm per module for a layout exercise, the
                full area is 37 × 0.5 = 18.5 mm per side, including a 2 mm
                border on each edge. This is arithmetic, not a measured scanning
                minimum.
              </p>
              <p className="text-base leading-6 text-(--text-secondary)">
                DENSO WAVE’s own worked example uses a 400 DPI printer and four
                printer dots per module: 25.4 ÷ 400 × 4 = 0.254 mm per module.
                Its 29-module code with margins totals 9.398 mm per side. That
                example demonstrates area calculation; it does not guarantee
                scanning at that size on your printer or phone.
              </p>
            </>
          ),
        },
        {
          id: "contrast",
          title: "Keep printed modules sharp and high contrast",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                Start with dark modules on a plain light background. Avoid blur
                from repeated resizing, nearby print marks, or a glossy finish
                that produces reflections. More correction does not repair an
                unreadable quiet zone or make a tiny pattern automatically
                usable.
              </p>
              <Checklist
                items={[
                  "Keep the image square and preserve its full border.",
                  "Use a plain light background and dark foreground.",
                  "Avoid folds, tight curves, and reflective placement.",
                  "Keep text and label borders outside the quiet zone.",
                ]}
              />
            </>
          ),
        },
        {
          id: "test",
          title: "Test the final label before the full print run",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                Print a proof using the intended layout, printer, paper, and
                finish. Test the densest code in the batch, not only the
                shortest URL: both images may have the same width but different
                module sizes.
              </p>
              <Checklist
                items={[
                  "Measure the printed width, including the quiet zone.",
                  "Scan at the expected distance, angle, and lighting.",
                  "Try more than one phone when the batch matters.",
                  "Check that the decoded destination matches the source row.",
                  "If scanning is unreliable, enlarge the code or simplify the payload, then retest.",
                ]}
              />
              <a
                href="/bulk-qr-code-generator#print-tips"
                className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-(--action-primary) px-4 py-3 font-bold text-(--text-on-primary)"
              >
                Apply print settings in the bulk generator
              </a>
            </>
          ),
        },
        {
          id: "faq",
          title: "QR code print-size questions",
          children: (
            <>
              <h3 className="text-[22px] leading-7 font-bold">
                Is there a minimum QR code size in millimetres?
              </h3>
              <p className="text-base leading-6 text-(--text-secondary)">
                There is no single minimum suitable for every payload and
                scanning setup. Choose a module size and complete area that fit
                your use, then test. The numerical examples above are not
                scan-test results.
              </p>
              <h3 className="text-[22px] leading-7 font-bold">
                Will a 300 DPI printer guarantee a readable code?
              </h3>
              <p className="text-base leading-6 text-(--text-secondary)">
                No. Printer resolution is only one factor. Layout scaling,
                module size, contrast, substrate, distance, and camera behaviour
                also matter. Test the printed output rather than relying on a
                DPI label.
              </p>
              <h3 className="text-[22px] leading-7 font-bold">
                Can I crop the white border to fit a label?
              </h3>
              <p className="text-base leading-6 text-(--text-secondary)">
                Preserve at least four modules of clear space on every edge.
                Make room in the label layout instead of cropping the required
                quiet zone.
              </p>
            </>
          ),
        },
      ]}
      related={[
        {
          label: "Prepare and export a bulk QR batch",
          href: "/guides/how-to-make-qr-codes-in-bulk",
        },
      ]}
    />
  );
}

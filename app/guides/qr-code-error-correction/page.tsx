import type { Metadata } from "next";
import { articleMetadata } from "@/lib/article-seo";
import { ShieldCheck } from "lucide-react";
import {
  ArticlePage,
  GuideCallout,
  Checklist,
} from "@/components/content/editorial-page";

export const metadata: Metadata = articleMetadata(
  "/guides/qr-code-error-correction",
  "QR Code Error Correction Levels: L, M, Q & H Explained",
  "L recovers about 7%, M 15%, Q 25% and H 30%. Learn what each level means and which one to pick for labels and packaging, and how to test the printed code.",
  "2026-10-10",
);

const levels = [
  [
    "L",
    "Approx. 7%",
    "Clean conditions where capacity and a less dense pattern matter.",
  ],
  [
    "M",
    "Approx. 15%",
    "A starting point for ordinary clean labels; the tool’s default.",
  ],
  [
    "Q",
    "Approx. 25%",
    "Consider for labels exposed to dirt or handling, then test.",
  ],
  [
    "H",
    "Approx. 30%",
    "The largest recovery allowance; assess density at the final size.",
  ],
];

export default function ErrorCorrectionPage() {
  return (
    <ArticlePage
      artwork="correction"
      eyebrow="QR SETTINGS"
      title="QR code error correction levels"
      current="QR code error correction"
      parent={{ label: "Guides", href: "/guides" }}
      path="/guides/qr-code-error-correction"
      updatedDate="2026-10-10"
      description="QR code error correction adds redundant data so a reader can recover some damaged codewords. The four levels, L, M, Q, and H, increase recovery capacity, but higher settings can require a larger or denser code for the same content."
      summary="Start with M for ordinary clean labels. Consider Q or H where damage is plausible, but compare actual density and test the final print. Recovery percentages describe codewords, not an area you can safely cover."
      sources={[
        {
          label:
            "DENSO WAVE: error correction levels and total-codeword restoration rates",
          href: "https://www.qrcode.com/en/about/error_correction.html",
        },
        {
          label: "DENSO WAVE: required quiet zone and code area",
          href: "https://www.qrcode.com/en/howto/code.html",
        },
      ]}
      sections={[
        {
          id: "levels",
          title: "Compare L, M, Q, and H recovery levels",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                DENSO WAVE gives the following approximate restoration rates for
                total codewords. It identifies M as the most frequently selected
                level and suggests considering Q or H in environments where
                codes can get dirty.
              </p>
              <div className="overflow-x-auto rounded-3xl bg-(--surface-default)">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm leading-6">
                  <caption className="sr-only">
                    QR code error correction levels and approximate
                    total-codeword restoration rates
                  </caption>
                  <thead className="bg-(--surface-primary)">
                    <tr>
                      <th scope="col" className="p-4 font-bold">
                        Level
                      </th>
                      <th scope="col" className="p-4 font-bold">
                        Restoration rate
                      </th>
                      <th scope="col" className="p-4 font-bold">
                        Practical starting point
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {levels.map(([level, rate, use]) => (
                      <tr key={level}>
                        <th
                          scope="row"
                          className="p-4 font-bold text-(--action-primary)"
                        >
                          {level}
                        </th>
                        <td className="p-4 text-(--text-secondary)">{rate}</td>
                        <td className="p-4 text-(--text-secondary)">{use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ),
        },
        {
          id: "percentages",
          title: "What the recovery percentages actually mean",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                A codeword is an eight-bit unit in the QR code’s data area. The
                percentage refers to restoration of total codewords, including
                the added correction data. It is not a percentage of the
                physical square that you can cover, cut away, or damage safely.
              </p>
              <GuideCallout icon={ShieldCheck}>
                H does not mean “cover any 30% of the image.” The location and
                distribution of damage matter, and a reader still needs to
                locate and interpret the symbol. Keep the finder patterns and
                quiet zone unobstructed.
              </GuideCallout>
              <p className="text-base leading-6 text-(--text-secondary)">
                The extra information uses Reed–Solomon error correction. It
                helps recover encoded data; it does not check whether you
                entered the correct URL or whether that website still works.
              </p>
            </>
          ),
        },
        {
          id: "choose",
          title: "Choose correction alongside content length and print size",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                Start with M for a clean label. If the label is likely to get
                dirty or worn, compare Q or H using exactly the same payload and
                final print width. Higher correction uses more capacity and may
                increase the QR version, adding more modules.
              </p>
              <p className="text-base leading-6 text-(--text-secondary)">
                For example, an asset label with a short identifier has
                different capacity needs from a product label with a long URL.
                If changing M to H increases the module count, printing both at
                the same width makes each H module smaller. The exact change
                depends on the payload and encoding, so inspect the generated
                result rather than assuming it always changes.
              </p>
              <p className="text-base leading-6 text-(--text-secondary)">
                If the pattern becomes too dense, give it more physical space or
                shorten unnecessary content. Use the{" "}
                <a
                  href="/guides/qr-code-print-size"
                  className="font-bold text-(--action-primary) underline"
                >
                  print-size and quiet-zone calculations
                </a>{" "}
                to plan the complete square.
              </p>
            </>
          ),
        },
        {
          id: "test",
          title: "Test correction on the final printed sample",
          children: (
            <>
              <p className="text-base leading-6 text-(--text-secondary)">
                Compare samples under the conditions people will actually
                encounter. Higher recovery cannot substitute for adequate module
                size, sharp printing, a clear margin, or contrast.
              </p>
              <Checklist
                items={[
                  "Generate the same content with the correction levels you are comparing.",
                  "Print at the intended physical width, including the quiet zone.",
                  "Scan at the expected distance and under realistic lighting.",
                  "Check any likely wear or dirt without assuming a guaranteed damage allowance.",
                  "Retest after changing the size, content, colours, or correction level.",
                ]}
              />
              <a
                href="/bulk-qr-code-generator#options"
                className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-(--action-primary) px-4 py-3 font-bold text-(--text-on-primary)"
              >
                Choose error correction in the bulk generator
              </a>
            </>
          ),
        },
        {
          id: "faq",
          title: "QR error correction questions",
          children: (
            <>
              <h3 className="text-[22px] leading-7 font-bold">
                Is H always the best error correction level?
              </h3>
              <p className="text-base leading-6 text-(--text-secondary)">
                No. It offers the largest recovery allowance, but may make the
                pattern denser at a fixed width. Choose for the expected
                conditions and verify the actual printed code.
              </p>
              <h3 className="text-[22px] leading-7 font-bold">
                Does higher correction fix glare or poor contrast?
              </h3>
              <p className="text-base leading-6 text-(--text-secondary)">
                It cannot guarantee recovery when the camera cannot distinguish
                or locate the pattern. Improve the surface, lighting, contrast,
                and size before relying on more correction.
              </p>
              <h3 className="text-[22px] leading-7 font-bold">
                Can H guarantee that a logo-covered QR code will scan?
              </h3>
              <p className="text-base leading-6 text-(--text-secondary)">
                No. Covering modules is not equivalent to the codeword
                restoration rate. QR Stud does not currently add logos; H is an
                error correction setting, not a logo-safety guarantee.
              </p>
            </>
          ),
        },
      ]}
      related={[
        {
          label: "Make and download QR codes in bulk",
          href: "/guides/how-to-make-qr-codes-in-bulk",
        },
        {
          label: "Compare bulk QR tools",
          href: "/best-bulk-qr-code-generators",
        },
      ]}
    />
  );
}

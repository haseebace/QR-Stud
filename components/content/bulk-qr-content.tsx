import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CircleCheck,
  FileImage,
  ImagePlus,
  Layers,
  Package,
  Plus,
  QrCode,
  ScanLine,
  Sheet,
  ShieldCheck,
  Ticket,
  Utensils,
} from "lucide-react";
import { ArtworkIcon } from "@/components/ui/artwork-icon";

const sectionClass = "flex flex-col gap-6 px-6 py-8 lg:px-16 lg:py-12";
const headingClass = "text-[32px] leading-10 font-bold text-(--text-primary)";
const titleClass = "text-[22px] leading-7 font-bold text-(--text-primary)";
const bodyClass = "text-base leading-6 text-(--text-secondary)";
const insetBorderClass =
  "outline outline-1 -outline-offset-1 outline-(--border-subtle)";
const cardClass =
  "flex min-w-0 flex-col gap-4 rounded-3xl bg-(--surface-default) p-6 lg:p-8";
const buttonClass = `inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl ${insetBorderClass} bg-(--surface-default) px-4 py-3 text-sm leading-6 font-bold text-(--text-primary) hover:bg-(--surface-subtle) lg:text-base`;

function Section({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className={sectionClass}>
      {children}
    </section>
  );
}

function Comparison() {
  const rows = [
    [
      "Change destination later",
      "Create a new code",
      "Often supported; check vendor",
    ],
    ["Scan analytics", "Not included", "May be included"],
    ["Account & payment", "No account or fee", "Varies by provider"],
    ["Content privacy", "Local processing", "Review upload/storage policy"],
  ];
  return (
    <div className="rounded-3xl bg-(--surface-default) p-4 lg:p-6">
      <div className="flex flex-col gap-2 rounded-2xl bg-(--surface-primary) p-4 lg:hidden">
        <p className="text-xs leading-4 text-(--action-primary)">
          STATIC VS DYNAMIC
        </p>
        <h3 className={titleClass}>Different tools, different jobs.</h3>
        <p className="text-sm leading-6 text-(--text-secondary)">
          Check each provider’s current plan.
        </p>
      </div>
      <table className="hidden w-full table-fixed border-separate border-spacing-0 text-left text-base leading-6 lg:table">
        <caption className="sr-only">
          Static QR workflow compared with dynamic paid tools
        </caption>
        <thead className="bg-(--surface-primary) text-(--text-primary)">
          <tr>
            <th scope="col" className="w-[29%] rounded-l-2xl px-6 py-4">
              What matters
            </th>
            <th scope="col" className="px-6 py-4">
              This static QR workflow
            </th>
            <th scope="col" className="rounded-r-2xl px-6 py-4">
              Dynamic paid tools
            </th>
          </tr>
        </thead>
        <tbody className="text-(--text-secondary)">
          {rows.map(([label, local, paid], index) => (
            <tr
              key={label}
              className={index % 2 ? "bg-(--surface-canvas)" : ""}
            >
              <th scope="row" className="px-6 py-4 font-bold">
                {label}
              </th>
              <td className="px-6 py-4">{local}</td>
              <td className="px-6 py-4">{paid}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="lg:hidden">
        {rows.map(([label, local, paid]) => (
          <div key={label} className="flex flex-col gap-4 py-4">
            <dt className="text-base leading-6 font-bold text-(--text-primary)">
              {label}
            </dt>
            <dd className="grid grid-cols-2 gap-4 text-sm leading-6 text-(--text-secondary)">
              <p>
                <span className="block">This tool</span>
                <span className="text-(--action-primary)">{local}</span>
              </p>
              <p>
                <span className="block">Paid dynamic</span>
                {paid}
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function BulkFaq() {
  const answers = [
    [
      "Do I need to download software?",
      "Use a modern web browser. Download only the finished PNGs or ZIP archive; the QR content, image generation, and ZIP assembly happen in the page.",
    ],
    [
      "Are static QR codes permanent?",
      "A static QR code has no built-in expiry. Its content cannot be changed after generation. A website it points to still needs to remain available, so check your destination before printing.",
    ],
    [
      "Can I make QR codes from Excel?",
      "Yes. Choose an .xlsx or .csv file, select the worksheet and content column, and optionally choose a file-name column. Legacy .xls files are not supported, so save them as .xlsx or CSV first.",
    ],
    [
      "Can I add a logo or text caption?",
      "The current output is PNG with shared size, colour, margin, and error-correction settings. Logo overlays, captions, SVG export, and PDF labels are outside this workflow.",
    ],
    [
      "How many QR codes can I generate?",
      "There is no fixed number that is safe for every device. Browser capacity depends on image size, payload length, memory, and the ZIP size. Start with a sample and split a batch if generation becomes slow; no account is required.",
    ],
  ];
  return (
    <section id="faq" className={`${sectionClass} lg:flex-row`}>
      <div className="flex flex-col gap-6 lg:w-96 lg:shrink-0">
        <h2 className={headingClass}>Questions before you generate?</h2>
        <p className={`${bodyClass} hidden lg:block`}>
          Practical answers about input files, output, privacy, and batch size.
        </p>
        <div className="hidden flex-col gap-2 rounded-2xl bg-(--surface-subtle) p-4 lg:flex">
          <p className="text-xs leading-4 font-bold text-(--action-primary)">
            BATCH LIMIT · TESTING PENDING
          </p>
          <p className={bodyClass}>
            There is no universal batch limit. Start with a sample, then split a
            large export if your device needs more memory.
          </p>
        </div>
      </div>
      <div className="min-w-0 flex-1 rounded-3xl bg-(--surface-default) p-6 lg:p-8">
        {answers.map(([question, answer], index) => (
          <details key={question} open={index === 0} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base leading-6 font-bold text-(--text-primary) group-open:lg:min-h-0 group-open:lg:pb-2 [&::-webkit-details-marker]:hidden">
              {question}
              <Plus
                aria-hidden="true"
                className="size-6 shrink-0 text-(--text-secondary) group-open:hidden"
              />
            </summary>
            <p className={`${bodyClass} max-w-[640px] pb-4`}>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function BulkQrContent() {
  return (
    <>
      <Section id="how-it-works">
        <h2 className={headingClass}>Make your batch in three steps</h2>
        <ol className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {[
            [
              "01",
              "Add your list",
              "Paste one URL or text value per line, or choose a CSV or Excel file from your device.",
              "URL / text  ·  CSV / Excel",
            ],
            [
              "02",
              "Set your options",
              "Choose the image size, quiet-zone margin, colours, and error correction for the batch.",
              "512 px  ·  M correction",
            ],
            [
              "03",
              "Download the ZIP",
              "Generate the batch, review a real preview, and save each image with a safe file name.",
              "labels.zip  →  named PNGs",
            ],
          ].map(([number, title, description, example], index) => (
            <li
              key={number}
              className={`${cardClass} ${index === 1 ? "max-lg:bg-(--surface-primary)" : ""}`}
            >
              <span className="text-[57px] leading-16 font-bold text-(--action-primary)">
                {number}
              </span>
              <h3 className={titleClass}>{title}</h3>
              <p className={bodyClass}>{description}</p>
              <p className="rounded-2xl bg-(--surface-subtle) p-3 text-xs leading-4 text-(--text-secondary)">
                {example}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="options">
        <h2 className={headingClass}>Choose the settings for every code</h2>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,768fr)_minmax(0,520fr)]">
          <article className={cardClass}>
            <h3 className={titleClass}>Size and quiet zone</h3>
            <p className={`${bodyClass} max-w-[560px]`}>
              Choose pixel dimensions and leave at least four modules of clear
              space around the pattern.
            </p>
            <div className="flex min-h-24 items-center gap-4 rounded-2xl bg-(--surface-canvas) p-4 lg:gap-6">
              <QrCode
                aria-hidden="true"
                className="size-16 shrink-0 text-(--text-primary)"
              />
              <p className="text-sm leading-6 text-(--text-secondary) lg:text-base">
                512 × 512 px
                <br />
                <span className="lg:hidden">4-module border</span>
                <span className="hidden lg:inline">4-module clear border</span>
              </p>
            </div>
          </article>
          <article className={`${cardClass} lg:bg-(--surface-primary)`}>
            <h3 className={titleClass}>Colour and format</h3>
            <p className={bodyClass}>
              Use strong contrast for easier scanning. PNG is the supported
              image format in this workflow.
            </p>
            <div className="flex min-h-20 items-center gap-4 rounded-2xl bg-(--surface-canvas) p-4 lg:min-h-24 lg:bg-(--surface-default)">
              <span
                aria-label="Dark foreground"
                className="size-12 shrink-0 rounded-2xl bg-(--action-primary)"
              />
              <span
                aria-label="Light background"
                className="size-12 shrink-0 rounded-2xl bg-(--surface-default)"
              />
              <p className="text-sm leading-6 text-(--text-secondary) lg:text-xs lg:leading-4">
                PNG output
                <br />
                Dark on light
              </p>
            </div>
          </article>
          <article className={cardClass}>
            <h3 className={titleClass}>Error correction</h3>
            <p className={`${bodyClass} max-w-[560px]`}>
              L, M, Q, or H. Higher correction tolerates more damage but can
              make the pattern denser.
            </p>
            <div
              aria-label="Error correction levels, M shown as an example"
              className="flex gap-2"
            >
              {["L", "M", "Q", "H"].map((level) => (
                <span
                  key={level}
                  className={`flex h-12 min-w-0 flex-1 items-center justify-center rounded-2xl font-bold lg:w-16 lg:flex-none ${level === "M" ? "bg-(--action-primary) text-(--text-on-primary)" : "bg-(--surface-subtle) text-(--text-primary)"}`}
                >
                  {level}
                </span>
              ))}
            </div>
          </article>
          <article className={`${cardClass} lg:bg-(--surface-subtle)`}>
            <h3 className={titleClass}>Logos and captions</h3>
            <p className={bodyClass}>
              Logo overlays and text captions are not part of the current PNG
              workflow. Keep the payload and filename mapping separate from the
              image output.
            </p>
            <div className="hidden min-h-12 items-center gap-2 rounded-2xl bg-(--surface-default) px-4 py-2 lg:flex">
              <ImagePlus
                aria-hidden="true"
                className="size-6 text-(--action-primary)"
              />
              <span className="text-xs leading-4 font-bold text-(--action-primary)">
                PLANNED NEXT
              </span>
            </div>
            <div className="flex flex-col gap-2 rounded-2xl bg-(--surface-primary) p-4 lg:hidden">
              <ImagePlus
                aria-hidden="true"
                className="size-6 text-(--action-primary)"
              />
              <p className="text-sm leading-6 text-(--text-secondary)">
                Asset 001.png
                <br />
                Filename from your data
              </p>
            </div>
          </article>
        </div>
      </Section>

      <Section id="spreadsheets">
        <div className="flex flex-col gap-6 rounded-3xl bg-(--surface-primary) p-6 lg:grid lg:grid-cols-[minmax(0,592fr)_minmax(0,608fr)] lg:items-center lg:gap-12 lg:p-8">
          <div className="flex min-w-0 flex-col gap-6">
            <h2 className={headingClass}>Starting from Excel or CSV?</h2>
            <p className={bodyClass}>
              Choose a content column, optionally name files from another
              column, and generate the batch locally. Export a Google Sheets tab
              as CSV to use the same workflow.
            </p>
            <Link
              href="/bulk-qr-code-generator-from-excel"
              className={`${buttonClass} self-stretch lg:self-start`}
            >
              <span className="lg:hidden">Open Excel &amp; CSV workflow</span>
              <span className="hidden lg:inline">
                Generate from Excel &amp; CSV
              </span>
            </Link>
          </div>
          <div className="hidden min-w-0 flex-1 flex-col gap-4 rounded-3xl bg-(--surface-default) p-6 lg:flex">
            <p className="text-xs leading-4 font-bold text-(--action-primary)">
              EXAMPLE WORKBOOK / LABELS.XLSX
            </p>
            <table className="w-full border-separate border-spacing-0 text-left text-xs leading-4 text-(--text-secondary) [&_td]:border-t-[16px] [&_td]:border-transparent [&_td]:bg-clip-padding">
              <caption className="sr-only">
                Example workbook with content and filename columns
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="rounded-l-2xl bg-(--surface-canvas) p-3 font-normal"
                  >
                    Content column
                  </th>
                  <th
                    scope="col"
                    className="rounded-r-2xl bg-(--surface-canvas) p-3 font-normal"
                  >
                    Filename column
                  </th>
                </tr>
              </thead>
              <tbody>
                {["01", "02", "03"].map((number) => (
                  <tr key={number}>
                    <td className="rounded-l-2xl bg-(--surface-canvas) p-3">
                      example.com/item/{number}
                    </td>
                    <td className="rounded-r-2xl bg-(--surface-canvas) p-3">
                      asset-0{number}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-2 rounded-3xl bg-(--surface-default) p-4 lg:hidden">
            <p className="text-xs leading-4 font-bold text-(--action-primary)">
              EXAMPLE · LABELS.XLSX
            </p>
            <dl className="flex flex-col gap-2 text-(--text-secondary)">
              <div className="flex flex-col gap-1 py-3">
                <dt className="text-xs leading-4">Content column</dt>
                <dd className="text-sm leading-6">example.com/item/01</dd>
              </div>
              <div className="flex flex-col gap-1 py-3">
                <dt className="text-xs leading-4">Filename column</dt>
                <dd className="text-sm leading-6">asset-001.png</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      <Section id="use-cases">
        <h2 className={headingClass}>
          Works with the lists you already manage
        </h2>
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {[
            {
              title: "Events and classrooms",
              description:
                "Create codes for tickets, activity links, resource sheets, and handouts.",
              file: "event-ticket-001.png",
              Icon: Ticket,
            },
            {
              title: "Inventory and packaging",
              description:
                "Label assets, products, packages, and item-specific records.",
              file: "asset-tag-001.png",
              Icon: Package,
            },
            {
              title: "Menus and marketing",
              description:
                "Share location menus, campaign pages, and useful destination links.",
              file: "menu-location-001.png",
              Icon: Utensils,
            },
          ].map(({ title, description, file, Icon }, index) => (
            <article
              key={title}
              className={`flex flex-col gap-2 py-4 lg:gap-4 lg:rounded-3xl lg:p-6 ${index === 1 ? "lg:bg-(--surface-subtle)" : "lg:bg-(--surface-default)"}`}
            >
              <Icon
                aria-hidden="true"
                className="size-6 text-(--action-primary) lg:size-8"
              />
              <h3 className={titleClass}>{title}</h3>
              <p className={bodyClass}>{description}</p>
              <p className="hidden items-center gap-2 py-3 text-xs leading-4 text-(--text-secondary) lg:flex">
                <FileImage aria-hidden="true" className="size-6" />
                {file}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="privacy">
        <div className="flex flex-col gap-6 rounded-3xl bg-(--action-primary) p-6 text-(--text-on-primary) lg:grid lg:grid-cols-[minmax(0,672fr)_minmax(0,528fr)] lg:items-center lg:gap-12 lg:p-8">
          <div className="flex min-w-0 flex-col gap-6 lg:gap-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <ArtworkIcon name="privacy" size={80} />
              <h2 className="min-w-0 text-[32px] leading-10 font-bold">
                Your batch stays in your browser.
              </h2>
            </div>
            <div className="flex gap-3 lg:gap-4">
              <ShieldCheck
                aria-hidden="true"
                className="size-6 shrink-0 lg:size-8"
              />
              <p className="text-base leading-6">
                <span className="lg:hidden">
                  Files and QR content are processed locally, never uploaded.
                </span>
                <span className="hidden lg:inline">
                  Your data stays here. Files and QR content are processed in
                  your browser, never uploaded.
                </span>
              </p>
            </div>
            <p className="text-sm leading-6 lg:text-base">
              This applies to your QR content and imported files. The privacy
              page explains the separate request data a website may receive.
            </p>
          </div>
          <ul className="hidden min-w-0 flex-1 flex-col gap-6 lg:flex">
            {[
              "Import on your device",
              "Generate in your browser",
              "Save directly to your files",
            ].map((label) => (
              <li
                key={label}
                className="flex items-center gap-3 text-base leading-6"
              >
                <CircleCheck aria-hidden="true" className="size-6 shrink-0" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="comparison">
        <h2 className={headingClass}>
          Static QR images or managed QR services?
        </h2>
        <Comparison />
        <p className="max-w-[640px] text-sm leading-6 text-(--text-secondary) lg:text-base">
          This compares product categories, not verified vendor plans. Check
          each provider’s current features before choosing.
        </p>
      </Section>

      <Section id="print-tips">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-6 rounded-3xl bg-(--surface-default) p-6 lg:w-[min(768px,60%)] lg:shrink-0 lg:bg-(--surface-subtle) lg:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <ArtworkIcon name="printSize" size={64} />
              <h2 className={`min-w-0 ${headingClass}`}>
                Print a code you can scan.
              </h2>
            </div>
            <p className={`${bodyClass} hidden max-w-[600px] lg:block`}>
              Keep a four-module quiet zone. Use a dark foreground on a light
              background. Test a printed sample at its intended size and
              distance before producing a full run.
            </p>
            <p className={`${bodyClass} lg:hidden`}>
              Before printing the whole batch, check a sample at its intended
              size and scan distance.
            </p>
            <ul className="flex flex-col gap-2 rounded-3xl bg-(--surface-primary) p-4 lg:hidden">
              {[
                "Four-module quiet zone",
                "Dark pattern, light background",
                "Proof at actual print size",
              ].map((label) => (
                <li
                  key={label}
                  className="flex min-h-12 items-center gap-3 text-sm leading-6 text-(--text-secondary)"
                >
                  <Check
                    aria-hidden="true"
                    className="size-6 shrink-0 text-(--action-primary)"
                  />
                  {label}
                </li>
              ))}
            </ul>
            <p className="hidden max-w-[600px] text-base leading-6 text-(--text-secondary) lg:block">
              There is no universal safe print size. Content density, printer
              quality, camera, lighting, and distance all matter. Use a real
              proof at the final size instead of relying on a generic minimum.
            </p>
            <p className="text-sm leading-6 text-(--text-secondary) lg:hidden">
              There is no universal safe print size. Density, printer quality,
              camera, light and distance matter. Test a real proof at the final
              size.
            </p>
            <Link
              href="/guides/qr-code-print-size"
              className={`${buttonClass} lg:self-start`}
            >
              Read the print-size guide
            </Link>
          </div>
          <div className="hidden min-w-0 flex-1 flex-col gap-6 p-8 lg:flex">
            <h3 className={titleClass}>Before you print the batch</h3>
            {[
              [
                "Keep the quiet zone",
                "Leave four modules clear on every edge.",
              ],
              ["Start with contrast", "Dark foreground. Light background."],
              [
                "Test the real thing",
                "Scan a sample at its final size and distance.",
              ],
            ].map(([title, description]) => (
              <div key={title} className="flex gap-4">
                <CircleCheck
                  aria-hidden="true"
                  className="size-6 shrink-0 text-(--action-primary)"
                />
                <p className={bodyClass}>
                  {title}
                  <br />
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <BulkFaq />

      <Section>
        <h2 className={headingClass}>Choose your next step</h2>
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {[
            {
              title: "From Excel & CSV",
              description:
                "Map spreadsheet columns and keep your export organized.",
              label: "Open spreadsheet workflow",
              href: "/bulk-qr-code-generator-from-excel",
              Icon: Sheet,
            },
            {
              title: "Make QR codes in bulk",
              description:
                "A practical walkthrough from a list to a finished batch.",
              label: "Read the guide",
              href: "/guides/how-to-make-qr-codes-in-bulk",
              Icon: Layers,
            },
            {
              title: "Error correction",
              description: "Understand the density and resilience trade-off.",
              label: "Explore L / M / Q / H",
              href: "/guides/qr-code-error-correction",
              Icon: ScanLine,
            },
            {
              title: "Compare bulk tools",
              description:
                "Use a short checklist to pick the right bulk tool for your job.",
              label: "Compare bulk tools",
              href: "/best-bulk-qr-code-generators",
              Icon: QrCode,
            },
          ].map(({ title, description, label, href, Icon }) => (
            <article key={title} className={cardClass}>
              <Icon
                aria-hidden="true"
                className="size-8 text-(--action-primary)"
              />
              <h3 className={titleClass}>{title}</h3>
              <p className={bodyClass}>{description}</p>
              <Link
                href={href}
                className="flex min-h-12 items-center justify-between gap-2 py-3 text-base leading-6 font-bold text-(--action-primary) hover:underline"
              >
                {label}
                <ArrowUpRight aria-hidden="true" className="size-6 shrink-0" />
              </Link>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}

import Link from "next/link";
import { Archive, ArrowUpRight, QrCode } from "lucide-react";
import { ArtworkIcon, type ArtworkName } from "@/components/ui/artwork-icon";
import { ButtonLink } from "@/components/ui/button";
import { TactileLink } from "@/components/ui/motion";

const bulkRoute = "/bulk-qr-code-generator";
const spreadsheetRoute = "/bulk-qr-code-generator-from-excel";

const exampleProducts = [
  { label: "01 / Product A", filename: "product-a.png" },
  { label: "02 / Product B", filename: "product-b.png" },
  { label: "03 / Product C", filename: "product-c.png" },
] as const;

const readingLinks = [
  {
    title: "How to make QR codes in bulk",
    artwork: "batch",
    href: "/guides/how-to-make-qr-codes-in-bulk",
    desktop: "Prepare your list, check the preview, then export a named batch.",
    mobile: "Prepare your list and export a neatly named batch.",
  },
  {
    title: "Choose a reliable print size",
    artwork: "printSize",
    href: "/guides/qr-code-print-size",
    desktop:
      "Keep modules and margins clear, and proof your labels before printing.",
    mobile: "Check clear margins before you print your labels.",
  },
  {
    title: "Understand error correction",
    artwork: "correction",
    href: "/guides/qr-code-error-correction",
    desktop: "Balance recovery and density with the right correction level.",
    mobile: "Find the balance between recovery and density.",
  },
] as const;

const panelBorder =
  "outline outline-1 -outline-offset-1 outline-[var(--border-subtle)]";
const bottomBorder =
  "relative after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[var(--border-subtle)]";
const sectionClass = "px-6 py-8 lg:px-16 lg:py-12";
const titleClass = "text-[32px] leading-10 font-bold";
const bodyClass = "text-base leading-6 text-[var(--text-secondary)]";
const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--action-primary)]";

function BatchIllustration() {
  return (
    <figure
      className={`flex min-w-0 w-full flex-col gap-4 rounded-[var(--radius-xl)] bg-[var(--surface-default)] p-4 lg:p-8 ${panelBorder}`}
      aria-label="Illustrative example of a list becoming three named PNG files in one ZIP"
    >
      <p className="text-[22px] leading-7 font-bold">
        From one list to a ready-to-use ZIP.
      </p>
      <div className="flex flex-col gap-2 rounded-[var(--radius-xl)] bg-[var(--surface-canvas)] p-4">
        <p className="text-xs leading-4 font-bold text-[var(--action-primary)]">
          PASTE A LIST&nbsp; /&nbsp; EXAMPLE
        </p>
        <p className="text-sm leading-6 text-[var(--text-secondary)]">
          example.com/product-a
          <br />
          example.com/product-b
          <br />
          example.com/product-c
        </p>
      </div>
      {exampleProducts.map((product) => (
        <div
          key={product.filename}
          className={`flex min-h-16 items-center gap-4 py-2 ${bottomBorder}`}
        >
          <QrCode className="size-12 shrink-0" aria-hidden="true" />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-base leading-6 font-bold">{product.label}</p>
            <p className="text-xs leading-4 text-[var(--text-secondary)]">
              {product.filename}
            </p>
          </div>
        </div>
      ))}
      <div className="flex items-center gap-3 rounded-[var(--radius-md)] bg-[var(--surface-primary)] p-4">
        <Archive
          className="size-6 shrink-0 text-[var(--action-primary)]"
          aria-hidden="true"
        />
        <p className="text-base leading-6 font-bold">One ZIP containing every code.</p>
      </div>
      <figcaption className="text-xs leading-4 text-[var(--text-secondary)]">
        Example preview · PNG files, named from your list
        <span className="sr-only">
          . These illustrative QR icons are not encoded QR images.
        </span>
      </figcaption>
    </figure>
  );
}

function CardLink({ href, children }: { href: string; children: string }) {
  return (
    <TactileLink
      href={href}
      className={`flex min-h-12 items-center justify-between gap-2 py-3 text-base leading-6 font-bold text-[var(--action-primary)] ${focusClass}`}
    >
      {children}
      <ArrowUpRight className="size-6 shrink-0" aria-hidden="true" />
    </TactileLink>
  );
}

interface WorkflowCardProps {
  artwork: ArtworkName;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  className?: string;
}

function WorkflowCard({
  artwork,
  title,
  description,
  href,
  linkLabel,
  className = "",
}: WorkflowCardProps) {
  return (
    <article
      className={`flex flex-col gap-4 rounded-[var(--radius-xl)] bg-[var(--surface-default)] p-6 ${panelBorder} ${className}`}
    >
      <ArtworkIcon name={artwork} size={80} />
      <h3 className="text-[22px] leading-7 font-bold">{title}</h3>
      <p className="text-sm leading-6 text-[var(--text-secondary)] lg:text-base">
        {description}
      </p>
      <CardLink href={href}>{linkLabel}</CardLink>
    </article>
  );
}

function ToolsHub() {
  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className={`flex flex-col gap-4 lg:gap-8 ${sectionClass}`}
    >
      <div className="flex flex-col gap-2">
        <h2 id="tools-heading" className={titleClass}>
          Tools for the lists you already manage
        </h2>
        <p className={`max-w-[640px] ${bodyClass}`}>
          Start with the bulk QR code generator, then choose the workflow that
          matches your source data.
        </p>
      </div>
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,640fr)_minmax(0,648fr)] lg:gap-6">
        <WorkflowCard
          artwork="batch"
          title="Bulk QR code generator"
          description="Paste a list, set your options, and download every code in one named ZIP."
          href={bulkRoute}
          linkLabel="Open the bulk QR generator"
          className="bg-[var(--surface-primary)] lg:hidden"
        />
        <article
          className={`hidden min-w-0 flex-col gap-6 self-start rounded-[var(--radius-xl)] bg-[var(--surface-primary)] p-8 lg:flex ${panelBorder}`}
        >
          <ArtworkIcon name="batch" size={96} />
          <div className="flex flex-col gap-2 rounded-[var(--radius-xl)] bg-[var(--surface-default)] p-4">
            {exampleProducts.map((product) => (
              <div
                key={product.filename}
                className="flex min-h-12 items-center gap-3"
              >
                <QrCode
                  className="size-8 shrink-0 text-[var(--action-primary)]"
                  aria-hidden="true"
                />
                <p className="text-sm leading-6 text-[var(--text-secondary)]">
                  {product.filename}
                </p>
              </div>
            ))}
          </div>
          <h3 className={titleClass}>Bulk QR code generator</h3>
          <p className={bodyClass}>
            Paste a list, set your options, and download every code in one named ZIP.
          </p>
          <CardLink href={bulkRoute}>Open the bulk QR generator</CardLink>
        </article>
        <div className="flex min-w-0 flex-col gap-4 lg:flex-1 lg:gap-6">
          <WorkflowCard
            artwork="spreadsheet"
            title="Bulk QR codes from Excel or CSV"
            description="Choose a worksheet, map your columns, and name each exported file from your data."
            href={spreadsheetRoute}
            linkLabel="Generate from Excel or CSV"
          />
          <WorkflowCard
            artwork="guides"
            title="Practical QR code guides"
            description="Learn how to prepare a batch, choose a print size, and use error correction."
            href="/guides"
            linkLabel="Explore the guides"
            className="bg-[var(--surface-subtle)]"
          />
        </div>
      </div>
    </section>
  );
}

function PrivacyFeature() {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className={sectionClass}
    >
      <div className="flex flex-col gap-6 rounded-[var(--radius-xl)] bg-[var(--surface-primary)] p-6 lg:grid lg:grid-cols-[minmax(0,480fr)_minmax(0,704fr)] lg:items-center lg:gap-16 lg:p-8">
        <div className="flex min-w-0 flex-col gap-6 sm:flex-row sm:items-center">
          <ArtworkIcon name="privacy" size={96} />
          <h2
            id="privacy-heading"
            className={titleClass}
          >
            Your data stays
            <br />
            on your device.
          </h2>
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
          <p className="text-sm leading-6 text-[var(--text-secondary)] lg:text-base">
            QR content and spreadsheets are processed on your device. You can
            create a batch without an account or an email address.
          </p>
          <ButtonLink href="/privacy" variant="secondary">
            See how privacy works
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function PracticalReading() {
  return (
    <section
      id="guides"
      aria-labelledby="guides-heading"
      className={`flex flex-col gap-4 lg:flex-row lg:gap-16 ${sectionClass}`}
    >
      <h2
        id="guides-heading"
        className={`${titleClass} lg:w-[384px] lg:shrink-0`}
      >
        Guides for clearer, more reliable QR codes.
      </h2>
      <div className="flex min-w-0 flex-col gap-4 lg:flex-1 lg:gap-0">
        {readingLinks.map((guide) => (
          <Link
            key={guide.title}
            href={guide.href}
            className={`flex items-center gap-4 py-3 lg:py-4 ${bottomBorder} ${focusClass}`}
          >
            <ArtworkIcon name={guide.artwork} size={64} />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h3 className="text-base leading-6 font-bold lg:text-[22px] lg:leading-7">
                {guide.title}
              </h3>
              <p className="text-sm leading-6 text-[var(--text-secondary)] lg:hidden">
                {guide.mobile}
              </p>
              <p className="hidden max-w-[576px] text-base leading-6 text-[var(--text-secondary)] lg:block">
                {guide.desktop}
              </p>
            </div>
            <ArrowUpRight
              className="size-6 shrink-0 text-[var(--action-primary)]"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <main
      id="main-content"
      data-page="home"
      className="mx-auto w-full max-w-[1440px] bg-[var(--surface-canvas)] text-[var(--text-primary)]"
    >
      <section
        aria-labelledby="home-heading"
        className="flex flex-col gap-8 px-6 pt-12 pb-6 lg:grid lg:grid-cols-[minmax(0,704fr)_minmax(0,544fr)] lg:items-center lg:gap-16 lg:px-16 lg:pt-16 lg:pb-12"
      >
        <div className="min-w-0">
          <div className="flex min-w-0 flex-col gap-4 lg:flex-1 lg:gap-6">
           <p className="text-xs leading-4 font-bold text-[var(--action-primary)]">
             BULK QR CODES, MADE SIMPLE
          </p>
          <h1
            id="home-heading"
            className="text-[32px] leading-10 font-bold lg:text-[57px] lg:leading-[64px]"
          >
             Create QR codes
             <br />
             from one list.
          </h1>
          <p className={`max-w-[544px] ${bodyClass}`}>
             Generate a batch of named QR codes from pasted text, CSV, or Excel.
             Preview the result, download a ZIP, and keep your data in your browser.
          </p>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <ButtonLink href={bulkRoute} variant="primary">
               Generate QR codes
            </ButtonLink>
            <ButtonLink href={spreadsheetRoute} variant="secondary">
               Start from Excel or CSV
            </ButtonLink>
          </div>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
             Free to use · No account required · Runs in your browser
          </p>
          </div>
        </div>
        <BatchIllustration />
      </section>
      <ToolsHub />
      <PrivacyFeature />
      <PracticalReading />
    </main>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";
import {
  Archive,
  ArrowRight,
  ArrowUpRight,
  File,
  FileSpreadsheet,
  FileText,
  List,
  ListChecks,
  Plus,
  Sheet,
  ShieldCheck,
} from "lucide-react";
import { ArtworkIcon, type ArtworkName } from "@/components/ui/artwork-icon";

const sectionClass = "flex flex-col gap-6 px-6 py-8 lg:gap-8 lg:px-16 lg:py-12";
const headingClass = "text-[32px] leading-10 font-bold text-(--text-primary)";
const titleClass = "text-[22px] leading-7 font-bold text-(--text-primary)";
const bodyClass = "text-sm leading-6 text-(--text-secondary) lg:text-base";
const insetBorderClass =
  "outline outline-1 -outline-offset-1 outline-(--border-subtle)";
const cardClass =
  "flex min-w-0 flex-col gap-3 rounded-3xl bg-(--surface-default) p-6 lg:gap-4";
const miniClass =
  "flex flex-col gap-1 rounded-2xl bg-(--surface-canvas) p-4 text-sm leading-6 lg:gap-3 lg:text-xs lg:leading-4";
const eyebrowClass = "text-xs leading-4 font-bold text-(--action-primary)";
const primaryButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-(--action-primary) px-4 py-3 text-sm leading-6 font-bold text-(--text-on-primary) hover:opacity-90 lg:text-base";
const secondaryButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl ${insetBorderClass} bg-(--surface-default) px-4 py-3 text-sm leading-6 font-bold text-(--text-primary) hover:bg-(--surface-subtle) lg:text-base`;

function Section({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className={sectionClass}>
      {children}
    </section>
  );
}

function ImportWorkflow() {
  return (
    <Section id="how-it-works">
      <h2 className={headingClass}>Turn a spreadsheet into a named ZIP.</h2>
      <ol className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        <li className={cardClass}>
          <p className={`${eyebrowClass} hidden lg:block`}>01 / PREPARE</p>
          <h3 className={titleClass}>
            <span className="lg:hidden">1 / </span>Prepare your columns
          </h3>
          <p className={`${bodyClass} hidden lg:block`}>
            Put the value to encode in one column. Add an optional column for
            file names.
          </p>
          <p className={`${bodyClass} lg:hidden`}>
            One column for QR content. Add another for file names when needed.
          </p>
          <div className={`${miniClass} hidden lg:flex`}>
            <table className="w-full table-fixed text-left text-xs leading-4">
              <caption className="sr-only">
                Fictional product data with product name and URL columns
              </caption>
              <thead className="text-(--action-primary)">
                <tr>
                  <th scope="col" className="pb-3">
                    product_name
                  </th>
                  <th scope="col" className="pb-3">
                    url
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="pb-3 text-(--text-primary)">Oak chair</td>
                  <td className="pb-3 break-all text-(--text-secondary)">
                    example.com/chair
                  </td>
                </tr>
                <tr>
                  <td className="text-(--text-primary)">Desk lamp</td>
                  <td className="break-all text-(--text-secondary)">
                    example.com/lamp
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={`${miniClass} text-(--action-primary) lg:hidden`}>
            product_name / url
          </p>
        </li>
        <li className={cardClass}>
          <p className={`${eyebrowClass} hidden lg:block`}>02 / MAP</p>
          <h3 className={titleClass}>
            <span className="lg:hidden">2 / </span>Map and review rows
          </h3>
          <p className={`${bodyClass} hidden lg:block`}>
            Choose the worksheet and columns, then review skipped or invalid
            rows before generating.
          </p>
          <p className={`${bodyClass} lg:hidden`}>
            Choose the worksheet and columns, then check the rows before
            generating.
          </p>
          <dl className={`${miniClass} hidden lg:flex`}>
            {[
              ["Worksheet", "Products"],
              ["url", "QR content"],
              ["product_name", "File name"],
            ].map(([source, target]) => (
              <div
                key={source}
                className="grid grid-cols-[1fr_16px_1fr] items-center gap-3"
              >
                <dt className="text-(--text-primary)">{source}</dt>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 text-(--action-primary)"
                />
                <dd className="font-bold text-(--action-primary)">{target}</dd>
              </div>
            ))}
          </dl>
          <p className={`${miniClass} text-(--action-primary) lg:hidden`}>
            url → QR content
            <br />
            product_name → File name
          </p>
        </li>
        <li className={cardClass}>
          <p className={`${eyebrowClass} hidden lg:block`}>03 / EXPORT</p>
          <h3 className={titleClass}>
            <span className="lg:hidden">3 / </span>Generate the batch
          </h3>
          <p className={`${bodyClass} hidden lg:block`}>
            Set shared image options for every code, then download one ZIP with
            safe file names.
          </p>
          <p className={`${bodyClass} lg:hidden`}>
            Apply shared image settings, then download one ZIP of named PNGs.
          </p>
          <div className={`${miniClass} hidden lg:flex`}>
            <p className="flex items-center gap-2 font-bold text-(--action-primary)">
              <Archive aria-hidden="true" className="size-4" />
              qr-codes.zip
            </p>
            <p className="text-(--text-primary)">Oak chair.png</p>
            <p className="text-(--text-primary)">Desk lamp.png</p>
          </div>
          <p className={`${miniClass} text-(--text-secondary) lg:hidden`}>
            Product A.png + Product B.png
            <br />
            One ZIP archive
          </p>
        </li>
      </ol>
    </Section>
  );
}

function Templates() {
  return (
    <section
      id="templates"
      className="grid grid-cols-1 lg:grid-cols-[minmax(0,832fr)_minmax(0,456fr)] lg:items-start lg:gap-6 lg:px-16 lg:py-12"
    >
      <div className="px-6 py-8 lg:p-0">
        <article className="flex min-w-0 flex-col gap-4 rounded-3xl bg-(--surface-default) p-6 lg:gap-6 lg:p-8">
          <p className={`${eyebrowClass} hidden lg:block`}>
            READY-TO-USE / CSV + XLSX
          </p>
          <div className="flex flex-col gap-4 lg:gap-2">
            <h2 className={headingClass}>Start with a sample spreadsheet.</h2>
            <p className={`${bodyClass} hidden max-w-[640px] lg:block`}>
              The example uses product_name and url columns. Replace the sample
              rows with your data and keep one header row.
            </p>
            <p className={`${bodyClass} lg:hidden`}>
              Use product_name and url headers, then replace the sample rows
              with your data.
            </p>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl bg-(--surface-canvas) p-4">
            <p className="hidden items-center gap-2 text-xs leading-4 font-bold text-(--text-primary) lg:flex">
              <Sheet
                aria-hidden="true"
                className="size-4 text-(--action-primary)"
              />
              SAMPLE WORKSHEET / PRODUCTS
            </p>
            <p className="text-xs leading-4 text-(--action-primary) lg:hidden">
              FICTIONAL SAMPLE / PRODUCTS
            </p>
            <div className="hidden overflow-hidden rounded-2xl bg-(--surface-default) lg:block">
              <table className="w-full table-fixed text-left text-base leading-6 text-(--text-secondary)">
                <caption className="sr-only">
                  Fictional sample worksheet for product QR codes
                </caption>
                <thead className="bg-(--surface-subtle) text-xs leading-4 text-(--text-primary)">
                  <tr>
                    <th scope="col" className="w-[34%] px-4 py-2">
                      product_name
                    </th>
                    <th scope="col" className="px-4 py-2">
                      url
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-2">Oak chair</td>
                    <td className="px-4 py-2 break-all">
                      https://example.com/chair
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">Desk lamp</td>
                    <td className="px-4 py-2 break-all">
                      https://example.com/lamp
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex flex-col gap-4 lg:hidden">
              {["A", "B"].map((letter) => (
                <div
                  key={letter}
                  className="flex flex-col gap-1 rounded-2xl bg-(--surface-default) p-4 text-sm leading-6 text-(--text-secondary)"
                >
                  <p>product_name: Product {letter}</p>
                  <p>url: example.com/{letter.toLowerCase()}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap">
            <a href="/samples/products.csv" download className={primaryButton}>
              <FileText aria-hidden="true" className="hidden size-6 lg:block" />
              Download sample CSV
            </a>
            <a
              href="/samples/products.xlsx"
              download
              className={secondaryButton}
            >
              <FileSpreadsheet
                aria-hidden="true"
                className="hidden size-6 text-(--action-primary) lg:block"
              />
              Download sample Excel
            </a>
          </div>
          <p className="text-xs leading-4 text-(--text-secondary)">
            <span className="lg:hidden">
              Fictional sample · replace rows before generating.
            </span>
            <span className="hidden lg:inline">
              Fictional sample shown · replace sample rows before generating.
            </span>
          </p>
        </article>
      </div>
      <div className="px-6 py-8 lg:p-0">
        <article className="flex min-w-0 flex-col gap-4 rounded-3xl bg-(--surface-primary) p-6 lg:p-8">
          <p className={`${eyebrowClass} hidden lg:block`}>
            FROM YOUR EXISTING SHEET
          </p>
          <h2 className={titleClass}>Using Google Sheets?</h2>
          <p className={`${bodyClass} hidden lg:block`}>
            Export the tab you need as CSV, then choose that file in the
            importer above.
          </p>
          <p className={`${bodyClass} lg:hidden`}>
            Export the tab you need, then choose the CSV in the importer above.
          </p>
          <div className="flex flex-col gap-1 rounded-2xl bg-(--surface-default) p-4 lg:gap-3">
            <p className="text-xs leading-4 text-(--action-primary) lg:font-bold">
              File → Download
            </p>
            <p className="text-sm leading-6 text-(--text-primary) lg:text-base lg:font-bold lg:text-(--action-primary)">
              Comma-separated values (.csv)
            </p>
            <p className="hidden items-center gap-2 text-xs leading-4 text-(--text-secondary) lg:flex">
              <FileText
                aria-hidden="true"
                className="size-4 text-(--action-primary)"
              />
              your-sheet.csv
            </p>
          </div>
          <p className={`${bodyClass} hidden lg:block`}>
            The tool reads the CSV from your device. Direct Google Sheets
            connection and tab-separated paste are not part of this workflow, so
            use a local CSV export.
          </p>
          <p className={`${bodyClass} lg:hidden`}>
            Use a local CSV export. Direct Sheets connection and tab-separated
            paste are not supported here.
          </p>
          <div className="hidden flex-col gap-3 lg:flex">
            <Link href="#generator" className={primaryButton}>
              Import CSV above
            </Link>
            <p className="text-xs leading-4 text-(--text-secondary)">
              Local processing. No spreadsheet uploads.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

function DataCleanup() {
  const cards = [
    {
      title: "Empty & duplicate values",
      Icon: List,
      desktop:
        "Empty content cells are skipped and whitespace is trimmed. Choose whether to remove duplicate content.",
      mobile:
        "Empty content cells are skipped. Whitespace is trimmed. You can choose whether to remove duplicate content.",
      context: "WITH DEDUPLICATION ENABLED",
      example: "Chair, [empty], Chair → Chair",
      note: "Blank cells skipped · duplicates removed when selected",
      mobileNote: "Duplicates removed only when selected.",
    },
    {
      title: "Safe file names",
      Icon: File,
      desktop:
        "Name files from a column or row number. Invalid characters are cleaned; collisions receive unique suffixes.",
      mobile:
        "Use a naming column or row numbers. Invalid filename characters are cleaned and collisions receive unique suffixes.",
      context: "FILENAME CHARACTERS",
      example: "Shelf/01 → Shelf_01.png",
      note: "Clean separators · add unique suffixes for collisions",
      mobileNote: "Unique suffixes keep file names distinct.",
    },
    {
      title: "Formula cells & encoding",
      Icon: Sheet,
      desktop:
        "Export formulas as values and save CSV as UTF-8. Format IDs and phone numbers as text to preserve leading zeros.",
      mobile:
        "Export formulas as values. Save CSV as UTF-8. Check leading zeros in IDs and phone numbers before export.",
      context: "KEEP IDS AS TEXT BEFORE EXPORT",
      example: "=A2 → Oak chair · ID 00123 → 00123",
      mobileExample: "ID 00123 → 00123",
      note: "Numeric formatting can drop zeros; export values as UTF-8",
      mobileNote: "Format IDs as text; export UTF-8 values.",
    },
    {
      title: "Errors & big batches",
      Icon: ListChecks,
      desktop:
        "Invalid rows are reported separately. Split very large files to keep your device responsive; practical capacity depends on your browser and file size.",
      mobile:
        "Review invalid rows separately. Split a very large file if your device slows down.",
      context: "REVIEW & SPLIT BEFORE GENERATING",
      example: "Invalid row → review / large file → smaller batches",
      mobileExample: "Invalid row → review\nVery large file → smaller batches",
      note: "Resolve row errors · use manageable batches for your device",
    },
  ];
  return (
    <Section id="data-cleanup">
      <h2 className={`${headingClass} max-w-[880px]`}>
        Know how each row becomes a file.
      </h2>
      <div className="grid gap-6 lg:grid-cols-2">
        {cards.map(
          ({
            title,
            Icon,
            desktop,
            mobile,
            context,
            example,
            mobileExample,
            note,
            mobileNote,
          }) => (
            <article key={title} className={cardClass}>
              <div className="flex items-center gap-4">
                <span className="hidden rounded-2xl bg-(--surface-primary) p-2 lg:block">
                  <Icon
                    aria-hidden="true"
                    className="size-6 text-(--action-primary)"
                  />
                </span>
                <h3 className={titleClass}>{title}</h3>
              </div>
              <p className={`${bodyClass} hidden lg:block`}>{desktop}</p>
              <p className={`${bodyClass} lg:hidden`}>{mobile}</p>
              <div className={miniClass}>
                <p className="hidden text-(--text-secondary) lg:block">
                  {context}
                </p>
                <p className="hidden text-base leading-6 font-bold text-(--text-primary) lg:block">
                  {example}
                </p>
                <p className="hidden text-(--text-secondary) lg:block">
                  {note}
                </p>
                <p className="whitespace-pre-line text-(--text-secondary) lg:hidden">
                  {mobileExample ?? example}
                  {mobileNote ? (
                    <>
                      <br />
                      {mobileNote}
                    </>
                  ) : null}
                </p>
              </div>
            </article>
          ),
        )}
      </div>
    </Section>
  );
}

function SpreadsheetFaq() {
  const answers = [
    [
      "Can I use more than one worksheet?",
      "You can choose a worksheet from an .xlsx workbook. Generate one worksheet at a time, then select another worksheet for your next batch. CSV files contain one table.",
    ],
    [
      "Can I name QR files from a column?",
      "Yes. Select the optional file-name column, or use row-number names. Invalid filename characters are cleaned, and duplicate names receive unique suffixes so ZIP entries are not overwritten.",
    ],
    [
      "What happens to blank rows?",
      "Rows with empty QR content are skipped, and surrounding whitespace is trimmed. The preview shows the usable row count. Removing duplicate content is optional.",
    ],
    [
      "Does my spreadsheet leave my device?",
      "No. CSV and XLSX parsing, QR generation, and ZIP creation happen in your browser. The importer does not send your file or QR content to a server, and it does not connect to your Google account.",
    ],
  ];
  return (
    <section
      id="faq"
      className="flex flex-col gap-6 px-6 py-8 lg:flex-row lg:px-16 lg:py-12"
    >
      <div className="flex flex-col gap-4 lg:w-[400px] lg:shrink-0">
        <p className={`${eyebrowClass} hidden lg:block`}>GOOD TO KNOW</p>
        <h2 className="text-[22px] leading-7 font-bold text-(--text-primary) lg:text-[32px] lg:leading-10">
          Questions before you import?
        </h2>
        <p className={`${bodyClass} hidden lg:block`}>
          A few practical details before you turn a worksheet into named QR
          codes.
        </p>
        <p className="hidden gap-4 pt-4 text-base leading-6 text-(--text-secondary) lg:flex">
          <ShieldCheck
            aria-hidden="true"
            className="size-6 shrink-0 text-(--action-primary)"
          />
          Your file stays on your device. Processing happens in your browser.
        </p>
      </div>
      <div className="min-w-0 flex-1 rounded-3xl bg-(--surface-default) p-4 lg:p-6">
        {answers.map(([question, answer]) => (
          <details key={question} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm leading-6 font-bold text-(--text-primary) lg:min-h-16 lg:text-base [&::-webkit-details-marker]:hidden">
              {question}
              <Plus
                aria-hidden="true"
                className="size-6 shrink-0 text-(--text-secondary) group-open:rotate-45"
              />
            </summary>
            <p className={`${bodyClass} pb-4`}>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function RelatedContent() {
  const cards = [
    {
      title: "Bulk QR generator",
      artwork: "batch",
      desktop: "Prefer a simple list? Use the paste-first workspace.",
      mobile: "Prefer a simple list? Try the paste-first tool.",
      label: "Open bulk generator",
      href: "/bulk-qr-code-generator",
    },
    {
      title: "Batch creation guide",
      artwork: "guides",
      desktop:
        "Follow the full workflow, from preparing your first row to downloading a ZIP.",
      mobile: "A practical walkthrough from list to ZIP.",
      label: "Read the how-to",
      href: "/guides/how-to-make-qr-codes-in-bulk",
    },
    {
      title: "Print-size guide",
      artwork: "printSize",
      desktop:
        "Choose a print size, protect the quiet zone, and test your codes before a full run.",
      mobile: "Plan image size, then test a printed code.",
      label: "Plan your print",
      href: "/guides/qr-code-print-size",
    },
  ] satisfies {
    title: string;
    artwork: ArtworkName;
    desktop: string;
    mobile: string;
    label: string;
    href: string;
  }[];
  return (
    <Section>
      <div className="flex items-center justify-between gap-6">
        <h2 className="text-[22px] leading-7 font-bold text-(--text-primary) lg:text-[32px] lg:leading-10">
          Continue with your batch
        </h2>
        <p className="hidden text-xs leading-4 font-bold text-(--text-secondary) lg:block">
          TOOLS &amp; PRACTICAL GUIDES
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        {cards.map(
          ({ title, artwork, desktop, mobile, label, href }, index) => (
            <article
              key={title}
              className={`flex min-w-0 flex-col gap-2 rounded-3xl bg-(--surface-default) p-4 lg:gap-4 lg:p-6 ${index === 0 ? "lg:bg-(--surface-primary)" : ""}`}
            >
              <ArtworkIcon name={artwork} size={64} />
              <h3 className={titleClass}>{title}</h3>
              <p className={`${bodyClass} hidden lg:block`}>{desktop}</p>
              <p className={`${bodyClass} lg:hidden`}>{mobile}</p>
              <Link
                href={href}
                className="flex min-h-12 items-center justify-between gap-2 py-3 text-base leading-6 font-bold text-(--action-primary) hover:underline"
              >
                {label}
                <ArrowUpRight aria-hidden="true" className="size-6 shrink-0" />
              </Link>
            </article>
          ),
        )}
      </div>
    </Section>
  );
}

export function SpreadsheetContent() {
  return (
    <>
      <ImportWorkflow />
      <Templates />
      <DataCleanup />
      <SpreadsheetFaq />
      <RelatedContent />
    </>
  );
}

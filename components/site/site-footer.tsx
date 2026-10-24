/* eslint-disable @next/next/no-img-element */

import Link from "next/link";

const companyLinks = [
  ["About", "/about"],
  ["Privacy", "/privacy"],
  ["Contact", "/contact"],
] as const;

const trademark =
  "QR Code is a registered trademark of DENSO WAVE INCORPORATED. QR Stud is not affiliated with DENSO WAVE.";
const linkStyle =
  "flex min-h-12 items-center py-3 text-[var(--text-secondary)] hover:text-[var(--action-primary)]";
const mobileLinkStyle = `${linkStyle} [body:has([data-page=home])_&]:justify-center`;

function DanielLaunchesBadge() {
  return (
    <div className="flex w-full justify-center [&>a>img]:h-auto [&>a>img]:max-w-full">
      {/* prettier-ignore */}
      <a href="https://daniellaunches.com" target="_blank">
        <img src="https://daniellaunches.com/badge-light.svg" alt="Featured on DanielLaunches" width="220" height="48" />
      </a>
    </div>
  );
}

function VerifiedDrBadge() {
  return (
    <div className="flex w-full justify-center [&>a>img]:h-auto [&>a>img]:max-w-full">
      {/* prettier-ignore */}
      <a href="https://verifieddr.com/website/qrstud-com" target="_blank">
        <img src="https://verifieddr.com/badge/qrstud-com.svg?style=flat&metric=truedr" alt="Verified DR - Verified Domain Rating for qrstud.com" width="180" height="28" />
      </a>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[var(--surface-subtle)]">
      <div className="hidden flex-col gap-6 lg:flex">
        <div className="mx-auto w-full max-w-[1440px] px-8 pt-8">
          <div className="grid grid-cols-4 gap-8">
            <div className="flex flex-col gap-2">
              <p className="font-bold">QR Stud</p>
              <p className="text-[var(--text-secondary)]">
                Free QR tools for lists and spreadsheets.
              </p>
              <p className="text-[var(--text-secondary)]">
                Processing stays in your browser.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-bold">Tools</p>
              <Link className={linkStyle} href="/bulk-qr-code-generator">
                Bulk QR generator
              </Link>
              <Link
                className={linkStyle}
                href="/bulk-qr-code-generator-from-excel"
              >
                Excel &amp; CSV
              </Link>
              <Link
                className={linkStyle}
                href="/bulk-barcode-and-qr-code-generator"
              >
                Barcodes
              </Link>
              <Link className={linkStyle} href="/bulk-vcard-qr-code-generator">
                vCard
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-bold">Learn</p>
              <Link className={linkStyle} href="/guides">
                Guides
              </Link>
              <Link className={linkStyle} href="/guides/qr-code-print-size">
                Print size
              </Link>
              <Link
                className={linkStyle}
                href="/guides/qr-code-error-correction"
              >
                Error correction
              </Link>
              <Link className={linkStyle} href="/best-bulk-qr-code-generators">
                Comparisons
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-bold">Company</p>
              {companyLinks.map(([label, href]) => (
                <Link key={label} className={linkStyle} href={href}>
                  {label}
                </Link>
              ))}
              <a className={linkStyle} href="mailto:contact@qrstud.com">
                Email us
              </a>
            </div>
          </div>
        </div>
        <div className="pb-8">
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-8 px-8 py-4 text-sm leading-6 text-[var(--text-secondary)]">
            <p>QR Stud · Free tools, less busywork.</p>
            <p>{trademark}</p>
          </div>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-4 p-6 text-center lg:hidden">
        <p className="text-[22px] leading-7 font-bold [body:has([data-page=home])_&]:text-center">
          QR Stud
        </p>
        <Link className={mobileLinkStyle} href="/bulk-qr-code-generator">
          Bulk QR generator
        </Link>
        <Link
          className={mobileLinkStyle}
          href="/bulk-qr-code-generator-from-excel"
        >
          Excel &amp; CSV
        </Link>
        <Link className={mobileLinkStyle} href="/guides">
          Guides
        </Link>
        <div className="grid grid-cols-3 gap-2 [body:has([data-page=home])_&]:flex [body:has([data-page=home])_&]:justify-center [body:has([data-page=home])_&]:gap-8">
          {companyLinks.map(([label, href]) => (
            <Link
              key={label}
              className={`${linkStyle} [body:has([data-page=home])_&]:justify-center`}
              href={href}
            >
              {label}
            </Link>
          ))}
          <a
            className={`${linkStyle} [body:has([data-page=home])_&]:justify-center`}
            href="mailto:contact@qrstud.com"
          >
            Email us
          </a>
        </div>
        <p className="text-sm leading-6 text-[var(--text-secondary)]">
          QR Stud · QR generation runs in your browser.
        </p>
        <p className="text-sm leading-6 text-[var(--text-secondary)]">
          {trademark}
        </p>
      </div>
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-3 px-6 pb-6 lg:px-8 lg:pb-8">
        <DanielLaunchesBadge />
        <VerifiedDrBadge />
      </div>
    </footer>
  );
}

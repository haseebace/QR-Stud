import type { Metadata } from "next";

export const SITE_URL = "https://qrstud.com";

// Content dates are editorial values, not build or crawl timestamps. Update a
// route's date when its published content changes; this snapshot was edited on
// 8 October 2026.
export const PUBLIC_ROUTES = [
  { path: "/", lastModified: "2026-10-08" },
  { path: "/bulk-qr-code-generator", lastModified: "2026-10-08" },
  { path: "/bulk-qr-code-generator-from-excel", lastModified: "2026-10-08" },
  { path: "/about", lastModified: "2026-10-08" },
  { path: "/privacy", lastModified: "2026-10-08" },
  { path: "/contact", lastModified: "2026-10-08" },
  { path: "/guides", lastModified: "2026-10-08" },
  { path: "/guides/how-to-make-qr-codes-in-bulk", lastModified: "2026-10-08" },
  { path: "/guides/qr-code-print-size", lastModified: "2026-10-08" },
  { path: "/guides/qr-code-error-correction", lastModified: "2026-10-08" },
  { path: "/best-bulk-qr-code-generators", lastModified: "2026-10-08" },
  { path: "/bulk-barcode-and-qr-code-generator", lastModified: "2026-10-08" },
  { path: "/bulk-vcard-qr-code-generator", lastModified: "2026-10-08" },
] as const;

export type PublicPath = (typeof PUBLIC_ROUTES)[number]["path"];

export function pageMetadata(path: PublicPath, title: string, description: string): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, siteName: "QR Studio" },
  };
}

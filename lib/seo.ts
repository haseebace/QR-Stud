import type { Metadata } from "next";

function resolveSiteUrl(value: string | undefined): string {
  const configuredUrl = value ?? "https://qrstud.com";
  const errorMessage =
    "Invalid NEXT_PUBLIC_SITE_URL: use an absolute HTTP(S) origin without credentials, a path, query, or fragment (an optional trailing root slash is allowed). Unset it to use the production default; an empty value is invalid.";

  // Check the original syntax before URL parsing can normalize invalid input.
  if (!/^https?:\/\/[^/?#\\@\s]+\/?$/i.test(configuredUrl)) {
    throw new Error(errorMessage);
  }

  let url: URL;
  try {
    url = new URL(configuredUrl);
  } catch {
    // Do not include the configured value or the parser error in diagnostics.
    throw new Error(errorMessage);
  }

  if (
    (url.protocol !== "http:" && url.protocol !== "https:") ||
    !url.hostname ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(errorMessage);
  }

  return url.origin;
}

// Keep direct access so Next.js can inline this public setting at build time.
export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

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

export interface SocialImageMetadata {
  path: string;
  twitterPath?: string;
  alt: string;
  width?: number;
  height?: number;
}

export function pageMetadata(
  path: PublicPath,
  title: string,
  description: string,
  socialImage?: SocialImageMetadata,
): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = socialImage
    ? {
        url: `${SITE_URL}${socialImage.path}`,
        width: socialImage.width ?? 1200,
        height: socialImage.height ?? 630,
        alt: socialImage.alt,
      }
    : undefined;
  const twitterImage =
    image && socialImage
      ? {
          ...image,
          url: `${SITE_URL}${socialImage.twitterPath ?? socialImage.path}`,
        }
      : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "QR Stud",
      ...(image ? { images: [image] } : {}),
    },
    ...(twitterImage
      ? {
          twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [twitterImage],
          },
        }
      : {}),
  };
}

export function toolStructuredData({
  path,
  name,
  description,
  breadcrumbs,
}: {
  path: string;
  name: string;
  description: string;
  breadcrumbs: { name: string; path: string }[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name,
        description,
        url: `${SITE_URL}${path}`,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any (web browser)",
        browserRequirements: "Requires JavaScript",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((breadcrumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: breadcrumb.name,
          item: `${SITE_URL}${breadcrumb.path}`,
        })),
      },
    ],
  };
}

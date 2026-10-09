import type { Metadata } from "next";
import { pageMetadata, SITE_URL, type PublicPath } from "@/lib/seo";

export function articleMetadata(path: PublicPath, title: string, description: string, updatedDate?: string): Metadata {
  const metadata = pageMetadata(path, title, description);

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      ...(updatedDate ? { modifiedTime: updatedDate } : {}),
    },
  };
}

export function articleStructuredData({ path, title, description, updatedDate, parent, current = title }: {
  path: PublicPath;
  title: string;
  description: string;
  updatedDate?: string;
  parent?: { label: string; href: string };
  current?: string;
}) {
  const url = `${SITE_URL}${path}`;
  const breadcrumbs = [
    { name: "Home", item: `${SITE_URL}/` },
    ...(parent ? [{ name: parent.label, item: new URL(parent.href, SITE_URL).href }] : []),
    { name: current, item: url },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        url,
        mainEntityOfPage: url,
        headline: title,
        description,
        inLanguage: "en",
        ...(updatedDate ? { dateModified: updatedDate } : {}),
        publisher: { "@type": "Organization", name: "QR Stud", url: `${SITE_URL}/about` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((breadcrumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...breadcrumb,
        })),
      },
    ],
  };
}

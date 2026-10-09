// @vitest-environment jsdom
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ArticlePage, GuideCard } from "../components/content/editorial-page";
import { StructuredData } from "../components/site/structured-data";
import { articleMetadata, articleStructuredData } from "../lib/article-seo";
import { pageMetadata } from "../lib/seo";

const path = "/guides/qr-code-print-size";
const title = "QR code print size";
const description =
  "Choose a print size and test your QR codes before printing a batch.";
const updatedDate = "2026-10-10";
const parent = { label: "Guides", href: "/guides" };

describe("editorial metadata", () => {
  it("preserves the production canonical and page copy while selecting article OpenGraph", () => {
    const metadata = articleMetadata(path, title, description, updatedDate);
    const base = pageMetadata(path, title, description);
    expect(metadata).toEqual({
      ...base,
      openGraph: {
        ...base.openGraph,
        type: "article",
        modifiedTime: updatedDate,
      },
    });
    expect(metadata.alternates?.canonical).toBe(
      "https://qrstud.com/guides/qr-code-print-size",
    );
    expect(metadata).not.toHaveProperty("authors");
    expect(metadata.openGraph).not.toHaveProperty("publishedTime");
    expect(metadata.openGraph).not.toHaveProperty("authors");
    expect(metadata.openGraph?.images).toEqual([
      expect.objectContaining({
        url: "https://qrstud.com/og/qr-stud-bulk-qr-codes.jpg",
        alt: "QR code print size — QR Stud browser-based QR tools",
      }),
    ]);
  });

  it("does not infer a modification date from the clock or route inventory", () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date("2035-01-01T12:00:00Z"));
      expect(
        articleMetadata(path, title, description).openGraph,
      ).not.toHaveProperty("modifiedTime");
      expect(
        articleMetadata(path, title, description, updatedDate).openGraph,
      ).toHaveProperty("modifiedTime", updatedDate);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("editorial structured data", () => {
  it("describes the visible article and breadcrumbs with production URLs", () => {
    const data = articleStructuredData({
      path,
      title,
      description,
      updatedDate,
      parent,
      current: "Print size",
    });
    expect(data).toEqual({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          url: "https://qrstud.com/guides/qr-code-print-size",
          mainEntityOfPage: "https://qrstud.com/guides/qr-code-print-size",
          headline: title,
          description,
          inLanguage: "en",
          dateModified: updatedDate,
          publisher: {
            "@type": "Organization",
            name: "QR Stud",
            url: "https://qrstud.com/about",
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://qrstud.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Guides",
              item: "https://qrstud.com/guides",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Print size",
              item: "https://qrstud.com/guides/qr-code-print-size",
            },
          ],
        },
      ],
    });
    expect(data["@graph"][0]).not.toHaveProperty("author");
    expect(data["@graph"][0]).not.toHaveProperty("datePublished");
    expect(data["@graph"][0]).not.toHaveProperty("image");
  });

  it("omits unknown dates and optional parent without manufacturing publication facts", () => {
    const data = articleStructuredData({ path, title, description });
    expect(data["@graph"][0]).not.toHaveProperty("dateModified");
    expect(data["@graph"][0]).not.toHaveProperty("datePublished");
    expect(data["@graph"][0]).not.toHaveProperty("author");
    expect(data["@graph"][1]).toMatchObject({
      itemListElement: [
        { position: 1, name: "Home", item: "https://qrstud.com/" },
        {
          position: 2,
          name: title,
          item: "https://qrstud.com/guides/qr-code-print-size",
        },
      ],
    });
  });

  it("escapes script-closing input through the existing serializer without changing the data", () => {
    const unsafeTitle = '</script><script>alert("payload")</script>';
    const data = articleStructuredData({
      path,
      title: unsafeTitle,
      description,
    });
    const html = renderToStaticMarkup(createElement(StructuredData, { data }));
    const container = document.createElement("div");
    container.innerHTML = html;
    expect(container.querySelectorAll("script")).toHaveLength(1);
    const payload = container.querySelector("script")!.textContent!;
    expect(payload).not.toContain("<");
    expect(JSON.parse(payload)).toEqual(data);
  });
});

describe("shared editorial page", () => {
  const props = {
    title,
    description,
    current: "Print size",
    sections: [
      {
        id: "scan-check",
        title: "Check the printed code",
        children: "Test a physical sample before a batch.",
      },
    ],
  };

  it("keeps existing callers compatible and omits schema and dates without their optional props", () => {
    const { container } = render(createElement(ArticlePage, props));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(title);
    expect(screen.getByRole("link", { name: "QR Stud" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(
      container.querySelector('script[type="application/ld+json"]'),
    ).toBeNull();
    expect(container.querySelector("time")).toBeNull();
  });

  it("renders an inline TOC before its linked sections at every breakpoint", () => {
    const { container } = render(createElement(ArticlePage, props));
    const toc = screen.getByRole("navigation", { name: "On this page" });
    const anchor = within(toc).getByRole("link", {
      name: props.sections[0].title,
    });
    expect(anchor).toHaveAttribute("href", "#scan-check");
    const section = container.querySelector("#scan-check")!;
    expect(
      toc.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(toc.className).not.toMatch(/hidden/);
    expect(container.querySelector("aside")).toBeNull();
  });

  it("keeps the visible fixed date, description, summary, sources, and schema in agreement", () => {
    const { container } = render(
      createElement(ArticlePage, {
        ...props,
        path,
        parent,
        updatedDate,
        summary: "Test the final print at the expected scanning distance.",
        sources: [
          {
            label: "DENSO WAVE QR guidance",
            href: "https://www.qrcode.com/en/howto/code.html",
          },
        ],
      }),
    );
    expect(container.querySelector("time")).toHaveAttribute(
      "datetime",
      updatedDate,
    );
    expect(container.querySelector("time")).toHaveTextContent(
      "10 October 2026",
    );
    expect(
      screen.getByRole("heading", { name: "Quick answer", level: 2 }),
    ).toBeVisible();
    expect(
      screen.getByText(
        "Test the final print at the expected scanning distance.",
      ),
    ).toBeVisible();
    expect(
      screen.getByRole("link", { name: "DENSO WAVE QR guidance" }),
    ).toHaveAttribute("href", "https://www.qrcode.com/en/howto/code.html");
    const data = JSON.parse(
      container.querySelector('script[type="application/ld+json"]')!
        .textContent!,
    );
    expect(data).toEqual(
      articleStructuredData({
        path,
        title,
        description,
        updatedDate,
        parent,
        current: props.current,
      }),
    );
    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(
      [...breadcrumb.querySelectorAll('li:not([aria-hidden="true"])')].map(
        (item) => item.textContent,
      ),
    ).toEqual(["Home", "Guides", "Print size"]);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("allows guide-index cards to use H2 while preserving the default H3 for nested cards", () => {
    const card = { title: "Print guide", description, href: path };
    const { rerender } = render(createElement(GuideCard, card));
    expect(
      screen.getByRole("heading", { name: card.title, level: 3 }),
    ).toBeVisible();
    rerender(createElement(GuideCard, { ...card, headingLevel: 2 }));
    expect(
      screen.getByRole("heading", { name: card.title, level: 2 }),
    ).toBeVisible();
  });
});

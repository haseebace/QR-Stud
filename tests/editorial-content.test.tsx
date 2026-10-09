// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Guides from "../app/guides/page";
import BulkGuide from "../app/guides/how-to-make-qr-codes-in-bulk/page";
import PrintGuide from "../app/guides/qr-code-print-size/page";
import CorrectionGuide from "../app/guides/qr-code-error-correction/page";
import Comparison from "../app/best-bulk-qr-code-generators/page";

// Test the real article content, not Next's static-image build loader.
vi.mock("@/components/ui/artwork-icon", () => ({ ArtworkIcon: () => null }));

const articles = [
  { Component: BulkGuide, path: "/guides/how-to-make-qr-codes-in-bulk", topic: "make QR codes in bulk" },
  { Component: PrintGuide, path: "/guides/qr-code-print-size", topic: "QR code print size" },
  { Component: CorrectionGuide, path: "/guides/qr-code-error-correction", topic: "QR code error correction" },
  { Component: Comparison, path: "/best-bulk-qr-code-generators", topic: "best bulk QR code generators" },
] as const;

describe("guide and article on-page content", () => {
  it.each(articles)("renders $path with visible content matching its schema and working TOC", ({ Component, path, topic }) => {
    const { container } = render(<Component />);
    const article = container.querySelector("article")!;
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    const intro = article.querySelector("header > p")!;
    expect(intro.textContent?.toLowerCase()).toContain(topic.toLowerCase());
    expect(screen.getByRole("heading", { name: "Quick answer" })).toBeVisible();
    const toc = screen.getByRole("navigation", { name: "On this page" });
    const anchors = within(toc).getAllByRole("link");
    expect(anchors.length).toBeGreaterThanOrEqual(4);
    for (const anchor of anchors) {
      const target = anchor.getAttribute("href")!.slice(1);
      const section = container.querySelector(`[id="${target}"]`);
      expect(section).not.toBeNull();
      expect(section?.querySelector("h2")?.textContent).toBe(anchor.textContent);
    }
    const data = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.textContent!);
    const schema = data["@graph"].find((item: Record<string, unknown>) => item["@type"] === "Article");
    expect(schema.url).toBe(`https://qrstud.com${path}`);
    expect(schema.headline).toBe(h1[0].textContent);
    expect(schema.description).toBe(intro.textContent);
    expect(schema.dateModified).toBe(article.querySelector("time")?.getAttribute("datetime"));
    expect(schema).not.toHaveProperty("author");
    expect(schema).not.toHaveProperty("datePublished");
    const sources = container.querySelector('[aria-labelledby="article-sources"]')!;
    expect(sources.querySelectorAll('a[href^="https://www.qrcode.com/"]').length).toBeGreaterThan(0);
    const ids = [...container.querySelectorAll("[id]")].map(element => element.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("links the guide hub to all three articles without skipping a heading level", () => {
    render(<Guides />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "How to make QR codes in bulk", level: 2 })).toBeVisible();
    for (const path of articles.slice(0, 3).map(item => item.path)) {
      expect(document.querySelector(`a[href="${path}"]`)).not.toBeNull();
    }
  });

  it("distinguishes correction percentages from physical damage allowances", () => {
    const { container } = render(<CorrectionGuide />);
    const table = screen.getByRole("table");
    for (const rate of ["7%", "15%", "25%", "30%"]) expect(table.textContent).toContain(rate);
    expect(container.textContent).toContain("total codewords");
    expect(container.textContent).toContain("not a percentage of the physical square");
    expect(container.textContent).toContain("does not currently add logos");
  });

  it("provides illustrative print arithmetic without claiming measured scan results", () => {
    const { container } = render(<PrintGuide />);
    expect(container.textContent).toContain("43.35 mm");
    expect(container.textContent).toContain("not a measured scanning minimum");
    expect(container.textContent).toContain("not scan-test results");
  });
});

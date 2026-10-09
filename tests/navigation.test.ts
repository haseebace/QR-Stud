import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HomePage } from "../components/pages/home-page";
import { SiteHeader } from "../components/site/site-header";
import { BulkQrContent } from "../components/content/bulk-qr-content";
import { SpreadsheetContent } from "../components/content/spreadsheet-content";

const state = vi.hoisted(() => ({
  mobileNavigationOpen: false,
  links: [] as { label: string; href: string }[],
}));

vi.mock("react", async (importOriginal) => {
  const react = await importOriginal<typeof import("react")>();
  return {
    ...react,
    useState: (initial: unknown) => [state.mobileNavigationOpen || initial, vi.fn()],
  };
});

vi.mock("next/link", async () => {
  const { Children, createElement, isValidElement } = await import("react");
  function text(node: ReactNode): string {
    return Children.toArray(node).map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      return isValidElement<{ children?: ReactNode }>(child) ? text(child.props.children) : "";
    }).join("");
  }
  return {
    default: ({ href, children }: { href: string; children: ReactNode }) => {
      state.links.push({ label: text(children), href });
      return createElement("a", { href }, children);
    },
  };
});

// Keep the real button wrapper so its href forwarding is exercised too.
vi.mock("@/components/ui/button", () => import("../components/ui/button"));

// Decorative image assets do not affect navigation. Keep Next's image loader
// out of these server-rendered link tests, including static artwork imports.
vi.mock("@/components/ui/artwork-icon", () => ({ ArtworkIcon: () => null }));

function linksFor(component: ComponentType) {
  renderToStaticMarkup(createElement(component));
  return state.links;
}

function expectLink(label: string, href: string) {
  expect(state.links.filter((link) => link.label === label)).toEqual([{ label, href }]);
}

beforeEach(() => {
  state.links.length = 0;
  state.mobileNavigationOpen = false;
});

describe("guide navigation", () => {
  it("opens the guides index from desktop navigation", () => {
    linksFor(SiteHeader);
    expectLink("Guides", "/guides");
  });

  it("opens the guides index from mobile navigation", () => {
    state.mobileNavigationOpen = true;
    linksFor(SiteHeader);
    expect(state.links.filter((link) => link.label === "Guides")).toEqual([
      { label: "Guides", href: "/guides" },
      { label: "Guides", href: "/guides" },
    ]);
  });

  it("opens actual guides and privacy from the home page", () => {
    linksFor(HomePage);
    expectLink("Explore the guides", "/guides");
    expectLink("See how privacy works", "/privacy");
    // Reading links include explanatory text as well as their headings.
    for (const [heading, href] of [
      ["How to make QR codes in bulk", "/guides/how-to-make-qr-codes-in-bulk"],
      ["Choose a reliable print size", "/guides/qr-code-print-size"],
      ["Understand error correction", "/guides/qr-code-error-correction"],
    ]) {
      const matches = state.links.filter((link) => link.label.startsWith(heading));
      expect(matches).toHaveLength(1);
      expect(matches[0].href).toBe(href);
    }
  });

  it("opens dedicated articles from bulk generator reading links", () => {
    linksFor(BulkQrContent);
    expectLink("Read the print-size guide", "/guides/qr-code-print-size");
    expectLink("Read the guide", "/guides/how-to-make-qr-codes-in-bulk");
    expectLink("Explore L / M / Q / H", "/guides/qr-code-error-correction");
  });

  it("opens spreadsheet articles while retaining the importer anchor", () => {
    linksFor(SpreadsheetContent);
    expectLink("Read the how-to", "/guides/how-to-make-qr-codes-in-bulk");
    expectLink("Plan your print", "/guides/qr-code-print-size");
    expectLink("Import CSV above", "#generator");
    expectLink("Open bulk generator", "/bulk-qr-code-generator");
  });
});

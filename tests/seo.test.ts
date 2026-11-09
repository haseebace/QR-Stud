import type { Metadata } from "next";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { describe, expect, it, vi } from "vitest";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { pageMetadata, PUBLIC_ROUTES, SITE_URL } from "../lib/seo";
import { articleMetadata } from "../lib/article-seo";

const appDirectory = new URL("../app/", import.meta.url);
const editorialPaths = [
  "/best-bulk-qr-code-generators",
  "/bulk-barcode-and-qr-code-generator",
  "/bulk-vcard-qr-code-generator",
  "/guides/how-to-make-qr-codes-in-bulk",
  "/guides/qr-code-error-correction",
  "/guides/qr-code-landing-page-checklist",
  "/guides/qr-code-print-size",
];
const expectedPaths = [
  "/",
  "/about",
  "/best-bulk-qr-code-generators",
  "/bulk-barcode-and-qr-code-generator",
  "/bulk-qr-code-generator",
  "/bulk-qr-code-generator-from-excel",
  "/bulk-vcard-qr-code-generator",
  "/contact",
  "/guides",
  "/guides/how-to-make-qr-codes-in-bulk",
  "/guides/qr-code-error-correction",
  "/guides/qr-code-landing-page-checklist",
  "/guides/qr-code-print-size",
  "/privacy",
];

function implementedPaths(
  directory: URL = appDirectory,
  prefix = "",
): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      return implementedPaths(
        new URL(`${entry.name}/`, directory),
        `${prefix}/${entry.name}`,
      );
    }
    return entry.name === "page.tsx" ? [prefix || "/"] : [];
  });
}

// Evaluate only the actual static metadata export, so the checks cover page
// wiring without importing fonts, UI components, or browser-only QR modules.
function exportedMetadata(file: URL): Metadata {
  const source = ts.createSourceFile(
    fileURLToPath(file),
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  for (const statement of source.statements) {
    if (
      !ts.isVariableStatement(statement) ||
      !statement.modifiers?.some(
        (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
      )
    )
      continue;
    const declaration = statement.declarationList.declarations.find(
      (node) => node.name.getText(source) === "metadata",
    );
    if (!declaration?.initializer) continue;
    const { outputText } = ts.transpileModule(
      `(${declaration.initializer.getText(source)})`,
      {
        compilerOptions: {
          target: ts.ScriptTarget.ES2017,
          module: ts.ModuleKind.None,
        },
      },
    );
    return runInNewContext(outputText, {
      pageMetadata,
      articleMetadata,
      SITE_URL,
      URL,
    }) as Metadata;
  }
  throw new Error(`No static metadata export in ${fileURLToPath(file)}`);
}

describe("public SEO route inventory", () => {
  it("includes all 14 implemented public pages, without 404 or future routes", () => {
    const paths = PUBLIC_ROUTES.map((route) => route.path);
    expect(implementedPaths().sort()).toEqual(expectedPaths);
    expect([...paths].sort()).toEqual(expectedPaths);
    expect(new Set(paths).size).toBe(14);
  });
});

describe("static page metadata", () => {
  it("uses the confirmed production metadata base without an inherited home canonical", () => {
    const metadata = exportedMetadata(new URL("layout.tsx", appDirectory));
    expect(metadata.metadataBase).toBeInstanceOf(URL);
    expect(metadata.metadataBase?.toString()).toBe("https://qrstud.com/");
    expect(metadata.alternates?.canonical).toBeUndefined();
    expect(metadata.openGraph).toBeUndefined();
  });

  it.each(expectedPaths)(
    "gives %s its own canonical and matching OpenGraph copy",
    (path) => {
      const file = new URL(
        path === "/" ? "page.tsx" : `${path.slice(1)}/page.tsx`,
        appDirectory,
      );
      const metadata = exportedMetadata(file);
      const url = `https://qrstud.com${path}`;
      expect(metadata.alternates?.canonical).toBe(url);
      expect(metadata.title).toEqual({ absolute: expect.any(String) });
      expect(metadata.description).toEqual(expect.any(String));
      expect(metadata.openGraph).toMatchObject({
        type: editorialPaths.includes(path) ? "article" : "website",
        url,
        title: (metadata.title as { absolute: string }).absolute,
        description: metadata.description,
        siteName: "QR Stud",
      });
      expect(metadata.openGraph?.images).toHaveLength(1);
      expect(metadata.twitter).toMatchObject({
        card: "summary_large_image",
        images: [{ url: "https://qrstud.com/og/qr-stud-bulk-qr-codes.jpg" }],
      });
      expect(new URL(url).origin).toBe("https://qrstud.com");
      expect(new URL(url).pathname).toBe(path);
      expect(metadata.robots).toBeUndefined();
    },
  );

  it.each([
    [
      "/",
      "QR Stud free online QR tools for lists, CSV files, and Excel workbooks",
    ],
    [
      "/bulk-qr-code-generator",
      "Free bulk QR code generator with private, browser-based ZIP downloads",
    ],
    [
      "/bulk-qr-code-generator-from-excel",
      "Bulk QR code generator from Excel and CSV files",
    ],
  ])("wires the supplied social image for %s", (path, alt) => {
    const file = new URL(
      path === "/" ? "page.tsx" : `${path.slice(1)}/page.tsx`,
      appDirectory,
    );
    const metadata = exportedMetadata(file);
    expect(metadata.openGraph?.images).toEqual([
      expect.objectContaining({
        url: "https://qrstud.com/og/qr-stud-bulk-qr-codes.jpg",
        width: 1200,
        height: 630,
        alt,
      }),
    ]);
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      images: [
        expect.objectContaining({
          url: "https://qrstud.com/og/qr-stud-bulk-qr-codes.jpg",
          width: 1200,
          height: 630,
          alt,
        }),
      ],
    });
  });

  it("declares the install manifest and light theme color", async () => {
    const { default: manifest } = await import("../app/manifest");
    expect(manifest()).toMatchObject({
      name: "QR Stud",
      start_url: "/",
      display: "standalone",
      theme_color: "#315a4a",
      background_color: "#f6f5f1",
    });
    expect(manifest().icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ src: "/icon.png" }),
        expect.objectContaining({ src: "/apple-icon.png" }),
      ]),
    );
  });
});

describe("sitemap", () => {
  it("publishes exactly the 14 production URLs with the site's slash policy", () => {
    const entries = sitemap();
    expect(entries.map((entry) => entry.url).sort()).toEqual(
      expectedPaths.map((path) => `https://qrstud.com${path}`).sort(),
    );
    expect(new Set(entries.map((entry) => entry.url)).size).toBe(14);
    expect(
      entries.find((entry) => entry.url === "https://qrstud.com/"),
    ).toBeDefined();
    expect(
      entries
        .filter((entry) => entry.url !== "https://qrstud.com/")
        .every((entry) => !entry.url.endsWith("/")),
    ).toBe(true);
  });

  it("uses valid editorial modification dates independent of build or crawl time", () => {
    const original = sitemap();
    for (const entry of original) {
      expect(entry.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const date = entry.lastModified as string;
      expect(new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10)).toBe(
        date,
      );
    }
    expect(original.map((entry) => entry.lastModified)).toEqual(
      PUBLIC_ROUTES.map((route) => route.lastModified),
    );

    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date("2030-01-01T12:00:00Z"));
      expect(sitemap()).toEqual(original);
      vi.setSystemTime(new Date("2031-06-01T12:00:00Z"));
      expect(sitemap()).toEqual(original);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("robots", () => {
  it("allows every crawler, including AI retrieval bots, and advertises the production sitemap", () => {
    expect(robots()).toEqual({
      rules: [{ userAgent: "*", allow: "/" }],
      sitemap: "https://qrstud.com/sitemap.xml",
    });
  });
});

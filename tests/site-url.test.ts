import type { Metadata } from "next";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

async function loadSeo(siteUrl: string | undefined) {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", siteUrl);
  vi.resetModules();
  return import("../lib/seo");
}

// Evaluate the actual root metadata initializer as in seo.test.ts, avoiding
// next/font and UI imports while still detecting hard-coded metadataBase URLs.
function rootMetadata(SITE_URL: string): Metadata {
  const file = new URL("../app/layout.tsx", import.meta.url);
  const source = ts.createSourceFile(fileURLToPath(file), readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement) || !statement.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ExportKeyword)) continue;
    const declaration = statement.declarationList.declarations.find(node => node.name.getText(source) === "metadata");
    if (!declaration?.initializer) continue;
    const { outputText } = ts.transpileModule(`(${declaration.initializer.getText(source)})`, {
      compilerOptions: { target: ts.ScriptTarget.ES2017, module: ts.ModuleKind.None },
    });
    return runInNewContext(outputText, { SITE_URL, URL }) as Metadata;
  }
  throw new Error("No static root metadata export found");
}

describe("shared SEO site URL configuration", () => {
  it("defaults to the production origin only when the setting is absent", async () => {
    const { SITE_URL, pageMetadata } = await loadSeo(undefined);
    expect(SITE_URL).toBe("https://qrstud.com");
    expect(pageMetadata("/", "Home", "Description").alternates?.canonical).toBe("https://qrstud.com/");
    const metadataBase = rootMetadata(SITE_URL).metadataBase;
    expect(metadataBase).toBeInstanceOf(URL);
    expect((metadataBase as URL).href).toBe("https://qrstud.com/");
  });

  it.each([
    ["https://preview.example.com", "https://preview.example.com"],
    ["https://preview.example.com/", "https://preview.example.com"],
    ["http://localhost:3000", "http://localhost:3000"],
    ["http://localhost:3000/", "http://localhost:3000"],
  ])("accepts %s and normalizes it to %s", async (setting, origin) => {
    const { SITE_URL } = await loadSeo(setting);
    expect(SITE_URL).toBe(origin);
    expect(SITE_URL.endsWith("/")).toBe(false);
  });

  it.each([
    ["empty string", ""],
    ["whitespace-only setting", "   "],
    ["malformed URL", "not-a-url"],
    ["missing protocol", "preview.example.com"],
    ["protocol-relative URL", "//preview.example.com"],
    ["unsupported protocol", "ftp://preview.example.com"],
    ["missing host", "https://"],
    ["invalid port", "http://localhost:invalid"],
    ["invalid host", "https://bad host.example.com"],
    ["username", "https://private-user@preview.example.com"],
    ["username and password", "https://private-user:private-password@preview.example.com"],
    ["pathname", "https://preview.example.com/private-path"],
    ["query string", "https://preview.example.com/?private-token=secret"],
    ["fragment", "https://preview.example.com/#private-fragment"],
  ])("rejects %s with an actionable error without echoing the setting", async (_label, setting) => {
    const failure = await loadSeo(setting).then(
      () => undefined,
      (error: unknown) => error,
    );
    expect(failure).toBeInstanceOf(Error);
    const message = (failure as Error).message;
    expect(message).toContain("NEXT_PUBLIC_SITE_URL");
    expect(message).toMatch(/https?/i);
    expect(message).toMatch(/origin/i);
    if (setting.trim()) expect(message).not.toContain(setting);
    expect(message).not.toMatch(/private-user|private-password|private-path|private-token|private-fragment/);
  });

  it.each([
    "https://preview.example.com/",
    "http://localhost:3000/",
  ])("propagates %s through every actual SEO producer", async setting => {
    const { SITE_URL, PUBLIC_ROUTES, pageMetadata } = await loadSeo(setting);
    const origin = setting.slice(0, -1);
    const [{ default: sitemap }, { default: robots }, { articleMetadata, articleStructuredData }] = await Promise.all([
      import("../app/sitemap"),
      import("../app/robots"),
      import("../lib/article-seo"),
    ]);

    for (const { path } of PUBLIC_ROUTES) {
      const metadata = pageMetadata(path, "Page title", "Page description");
      expect(metadata.alternates?.canonical).toBe(`${origin}${path}`);
      expect(metadata.openGraph).toMatchObject({ url: `${origin}${path}` });
    }

    const entries = sitemap();
    expect(entries.map(entry => entry.url)).toEqual(PUBLIC_ROUTES.map(({ path }) => `${origin}${path}`));
    expect(entries.map(entry => entry.lastModified)).toEqual(PUBLIC_ROUTES.map(({ lastModified }) => lastModified));
    expect(robots()).toEqual({
      rules: [{ userAgent: "*", allow: "/" }],
      sitemap: `${origin}/sitemap.xml`,
    });

    const path = "/guides/qr-code-print-size";
    const url = `${origin}${path}`;
    const metadata = articleMetadata(path, "Print size", "Printing advice", "2026-10-08");
    expect(metadata.alternates?.canonical).toBe(url);
    expect(metadata.openGraph).toMatchObject({ type: "article", url });

    const data = articleStructuredData({
      path,
      title: "Print size",
      description: "Printing advice",
      parent: { label: "Guides", href: "/guides" },
    });
    expect(data["@graph"]).toEqual([
      expect.objectContaining({
        "@type": "Article",
        url,
        mainEntityOfPage: url,
        publisher: { "@type": "Organization", name: "QR Stud", url: `${origin}/about` },
      }),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${origin}/guides` },
          { "@type": "ListItem", position: 3, name: "Print size", item: url },
        ],
      },
    ]);

    const root = rootMetadata(SITE_URL);
    expect(root.metadataBase).toBeInstanceOf(URL);
    expect((root.metadataBase as URL).href).toBe(`${origin}/`);
    expect(root.alternates?.canonical).toBeUndefined();
    expect(root.openGraph).toBeUndefined();
  });
});

describe("public site URL environment example", () => {
  it("documents the public setting while keeping private env files ignored", () => {
    const example = readFileSync(new URL("../.env.example", import.meta.url), "utf8");
    expect(example).toMatch(/^NEXT_PUBLIC_SITE_URL=https:\/\/qrstud\.com\/?\s*$/m);

    // Ask Git to apply the actual ignore rules rather than approximating glob
    // semantics; --no-index keeps this check meaningful after files are tracked.
    const privateFiles = [".env", ".env.local", ".env.production", ".env.example.local"];
    const ignored = spawnSync("git", ["check-ignore", "--no-index", "--stdin"], {
      cwd: fileURLToPath(new URL("../", import.meta.url)),
      input: [...privateFiles, ".env.example"].join("\n") + "\n",
      encoding: "utf8",
    });
    expect(ignored.error).toBeUndefined();
    expect(ignored.status).toBe(0);
    expect(ignored.stdout.trim().split("\n").sort()).toEqual([...privateFiles].sort());
  });
});

import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:net";
import { resolve } from "node:path";
import { JSDOM } from "jsdom";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PUBLIC_ROUTES, SITE_URL } from "../../lib/seo";

let server: ChildProcess | undefined;
let origin: string;
const pages = new Map<string, Document>();

beforeAll(async () => {
  const probe = createServer();
  probe.listen(0, "127.0.0.1");
  await once(probe, "listening");
  const address = probe.address();
  if (!address || typeof address === "string")
    throw new Error("Unable to allocate a local test port");
  const port = address.port;
  await new Promise<void>((yes, no) =>
    probe.close((error) => (error ? no(error) : yes())),
  );
  origin = `http://127.0.0.1:${port}`;
  server = spawn(
    process.execPath,
    [
      resolve("node_modules/next/dist/bin/next"),
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      String(port),
    ],
    {
      cwd: process.cwd(),
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  let output = "";
  server.stdout?.on("data", (chunk) => {
    output = (output + chunk.toString()).slice(-8000);
  });
  server.stderr?.on("data", (chunk) => {
    output = (output + chunk.toString()).slice(-8000);
  });
  for (let attempt = 0; attempt < 50; attempt++) {
    if (server.exitCode !== null)
      throw new Error(`Production server exited: ${output}`);
    try {
      const response = await fetch(origin, {
        signal: AbortSignal.timeout(500),
      });
      if (response.ok) return;
    } catch {
      /* The local child server may still be starting. */
    }
    await new Promise((yes) => setTimeout(yes, 200));
  }
  throw new Error(`Production server did not become ready: ${output}`);
});

afterAll(async () => {
  if (server && server.exitCode === null) {
    const exited = once(server, "exit");
    server.kill("SIGTERM");
    await exited;
  }
});

async function page(path: string) {
  if (!pages.has(path)) {
    const response = await fetch(`${origin}${path}`);
    expect(response.status, path).toBe(200);
    expect(response.headers.get("content-type"), path).toContain("text/html");
    expect(response.headers.get("x-robots-tag") ?? "", path).not.toMatch(
      /noindex/i,
    );
    pages.set(
      path,
      new JSDOM(await response.text(), { url: `${origin}${path}` }).window
        .document,
    );
  }
  return pages.get(path)!;
}

describe("production pages and crawlable HTML", () => {
  it.each(PUBLIC_ROUTES)(
    "$path serves one H1, complete metadata and content without JavaScript",
    async ({ path }) => {
      const document = await page(path);
      expect(document.querySelectorAll("h1"), path).toHaveLength(1);
      expect(
        document.querySelector("h1")?.textContent?.trim(),
        path,
      ).toBeTruthy();
      expect(document.querySelectorAll("title"), path).toHaveLength(1);
      expect(document.title.trim(), path).toBeTruthy();
      expect(
        document
          .querySelector('meta[name="description"]')
          ?.getAttribute("content"),
        path,
      ).toBeTruthy();
      expect(
        document.querySelectorAll('link[rel="canonical"]'),
        path,
      ).toHaveLength(1);
      // Next normalizes a bare-origin canonical without its trailing slash;
      // URL serialization compares the same absolute URL without false failures.
      const canonical = document
        .querySelector('link[rel="canonical"]')
        ?.getAttribute("href");
      const openGraphUrl = document
        .querySelector('meta[property="og:url"]')
        ?.getAttribute("content");
      expect(canonical, path).toMatch(/^https:\/\//);
      expect(openGraphUrl, path).toMatch(/^https:\/\//);
      expect(new URL(canonical!).href, path).toBe(
        new URL(`${SITE_URL}${path}`).href,
      );
      expect(new URL(openGraphUrl!).href, path).toBe(
        new URL(`${SITE_URL}${path}`).href,
      );
      expect(
        document
          .querySelector('meta[name="robots"]')
          ?.getAttribute("content") ?? "",
        path,
      ).not.toMatch(/noindex/i);
      expect(document.querySelector("main#main-content"), path).not.toBeNull();
      for (const script of document.querySelectorAll(
        'script[type="application/ld+json"]',
      )) {
        expect(() => JSON.parse(script.textContent ?? ""), path).not.toThrow();
      }
    },
  );

  it("exposes the homepage site identity JSON-LD", async () => {
    const document = await page("/");
    expect(document.title).toBe("QR Stud | Free Private QR Code Tools");
    const schemas = [
      ...document.querySelectorAll('script[type="application/ld+json"]'),
    ]
      .map((script) => JSON.parse(script.textContent ?? ""))
      .flatMap((schema) => schema["@graph"] ?? []);
    const organization = schemas.find(
      (schema) => schema["@type"] === "Organization",
    );
    const website = schemas.find((schema) => schema["@type"] === "WebSite");

    expect(organization).toMatchObject({
      name: "QR Stud",
      url: "https://qrstud.com/",
      logo: "https://qrstud.com/icon.png",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "contact@qrstud.com",
        url: "https://qrstud.com/contact",
      },
    });
    expect(website).toMatchObject({
      name: "QR Stud",
      alternateName: ["QRStud"],
      url: "https://qrstud.com/",
    });
    expect(website.publisher).toEqual({
      "@id": "https://qrstud.com/#organization",
    });

    const contactDocument = await page("/contact");
    expect(
      contactDocument.querySelector('a[href="mailto:contact@qrstud.com"]')
        ?.textContent,
    ).toContain("contact@qrstud.com");
  });

  it("all internal links and fragment targets resolve on implemented pages", async () => {
    const urls = new Set<string>();
    for (const { path } of PUBLIC_ROUTES) {
      const document = await page(path);
      for (const anchor of document.querySelectorAll("a[href]")) {
        const href = anchor.getAttribute("href")!;
        const target = new URL(href, `${origin}${path}`);
        if (target.origin !== origin) continue;
        if (target.hash) {
          const targetPage = await page(target.pathname);
          expect(
            targetPage.getElementById(decodeURIComponent(target.hash.slice(1))),
            `${path} links to ${href}`,
          ).not.toBeNull();
        }
        urls.add(target.pathname + target.search);
      }
    }
    for (const path of urls) {
      expect(
        (await fetch(`${origin}${path}`)).status,
        `Broken internal link: ${path}`,
      ).toBe(200);
    }
  });
});

describe("production resources and routing", () => {
  it("serves a valid sitemap and permissive robots file", async () => {
    const sitemapResponse = await fetch(`${origin}/sitemap.xml`);
    expect(sitemapResponse.status).toBe(200);
    expect(sitemapResponse.headers.get("content-type")).toContain("xml");
    const xml = new JSDOM(await sitemapResponse.text(), {
      contentType: "text/xml",
    }).window.document;
    expect(
      [...xml.querySelectorAll("loc")].map((node) => node.textContent).sort(),
    ).toEqual(PUBLIC_ROUTES.map(({ path }) => `${SITE_URL}${path}`).sort());
    const robotsResponse = await fetch(`${origin}/robots.txt`);
    expect(robotsResponse.status).toBe(200);
    const robots = await robotsResponse.text();
    expect(robots).toMatch(/User-Agent: \*/i);
    expect(robots).toMatch(/Allow: \//);
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    expect(robots).not.toMatch(/Disallow: \/\s*$/m);
  });

  it("serves the manifest, theme color, and supplied social image", async () => {
    const manifestResponse = await fetch(`${origin}/manifest.webmanifest`);
    expect(manifestResponse.status).toBe(200);
    expect(manifestResponse.headers.get("content-type")).toMatch(/json/);
    expect(await manifestResponse.json()).toMatchObject({
      name: "QR Stud",
      display: "standalone",
      theme_color: "#315a4a",
      background_color: "#f6f5f1",
    });

    const home = await page("/");
    expect(
      home.querySelector('meta[name="theme-color"]')?.getAttribute("content"),
    ).toBe("#315a4a");

    for (const path of ["/og/qr-stud-bulk-qr-codes.jpg"]) {
      const response = await fetch(`${origin}${path}`);
      expect(response.status, path).toBe(200);
      expect(response.headers.get("content-type"), path).toContain(
        "image/jpeg",
      );
    }
  });

  it("serves sample downloads with real CSV and XLSX data", async () => {
    const csv = await fetch(`${origin}/samples/products.csv`);
    expect(csv.status).toBe(200);
    expect(await csv.text()).toContain("product_name,url");
    const xlsx = await fetch(`${origin}/samples/products.xlsx`);
    expect(xlsx.status).toBe(200);
    const bytes = new Uint8Array(await xlsx.arrayBuffer());
    expect([...bytes.slice(0, 2)]).toEqual([0x50, 0x4b]);
    expect(bytes.length).toBeGreaterThan(100);
  });

  it("delivers all rendered scripts, styles, and artwork without missing assets", async () => {
    const assets = new Set<string>();
    let imageCount = 0;
    for (const { path } of PUBLIC_ROUTES) {
      const document = await page(path);
      for (const element of document.querySelectorAll(
        'script[src], link[rel="stylesheet"][href], [data-artwork] img',
      )) {
        const url = element.getAttribute("src") ?? element.getAttribute("href");
        if (!url || !url.startsWith("/")) continue;
        assets.add(url);
        if (element.tagName === "IMG") {
          imageCount++;
          expect(element.getAttribute("alt")).toBe("");
          expect(element.parentElement?.className).toContain("rounded-2xl");
          expect(element.getAttribute("loading")).toBe("lazy");
          expect(Number(element.getAttribute("width"))).toBeGreaterThanOrEqual(
            48,
          );
        }
      }
    }
    expect(imageCount).toBeGreaterThan(0);
    for (const asset of assets) {
      const response = await fetch(`${origin}${asset}`, {
        headers: { Accept: "image/webp" },
      });
      expect(response.status, asset).toBe(200);
      if (asset.startsWith("/_next/image?")) {
        expect(response.headers.get("content-type"), asset).toBe("image/webp");
        expect((await response.arrayBuffer()).byteLength, asset).toBeLessThan(
          15000,
        );
      }
    }
  });

  it("prerenders all public routes completely at build time", async () => {
    const manifest = JSON.parse(
      await readFile(resolve(".next/prerender-manifest.json"), "utf8"),
    );
    // Only inspect public route flags; never print private Next preview keys.
    for (const { path } of PUBLIC_ROUTES) {
      expect(manifest.routes[path], path).toMatchObject({
        compute: "static",
        response: "complete",
        initialRevalidateSeconds: false,
      });
    }
    expect(manifest.dynamicRoutes).toEqual({});
  });

  it("returns a real 404 for unknown pages and permanently normalizes trailing slashes", async () => {
    const missing = await fetch(`${origin}/this-route-does-not-exist`);
    expect(missing.status).toBe(404);
    const document = new JSDOM(await missing.text()).window.document;
    expect(
      document.querySelector('meta[name="robots"]')?.getAttribute("content"),
    ).toContain("noindex");
    expect(document.querySelector("h1")?.textContent).toMatch(
      /couldn['’]t find that page/i,
    );
    expect(
      document.querySelector('a[href="/bulk-qr-code-generator"]'),
    ).not.toBeNull();
    const slash = await fetch(`${origin}/bulk-qr-code-generator/`, {
      redirect: "manual",
    });
    expect([301, 308]).toContain(slash.status);
    expect(new URL(slash.headers.get("location")!, origin).pathname).toBe(
      "/bulk-qr-code-generator",
    );
  });
});

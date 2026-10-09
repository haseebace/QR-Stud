# PRD: Bulk QR Code Generator — an SEO-first tools site (Next.js)

**Status:** Draft v1 · **Date:** 7 Oct 2026 · **Stack:** Next.js (App Router) + TypeScript · **Audience:** worldwide, English first, translations later
**Domain:** `qrstud.com` (DNS in Cloudflare, hosted on Vercel) · **Brand name:** QR Stud

> Sources: your Search Atlas screenshots and PDF, your related-keywords CSV (34 rows), and Backlinko's keyword research guide, SEO checklist and pillar-page guide (summarised and adapted in my own words; links in Appendix B).

---

## 1. Summary

### 1.1 Product
A free, browser-based **bulk QR code generator**: paste a list, or upload a CSV/Excel file, and download every QR code in one ZIP. It is the first tool of a wider tools site, but the site is built around this one keyword cluster first.

### 1.2 Why this keyword
- Demand looks large and rising: the main keyword group sits around **90K searches/month** in Google Ads–style data, up from ~74K to ~135K over 12 months (see §2).
- The worldwide SERP has a **format gap**: GitHub, StackOverflow, app-store listings and an Instagram reel rank next to only one real web tool.
- Existing tools have clear weaknesses (free cap, signup/credits, stores your data, dated UX).
- It can be built **100% client-side**, so there are no server or API costs.

### 1.3 Goals
1. Ship a bulk QR tool that is clearly better than QRExplore and the other web tools for a first-time visitor.
2. Get the main page indexed and ranking for the **main keyword group** and the **free** variants.
3. Build a small topic cluster (pillar + cluster pages) that expands to long-tail terms.
4. Earn the first real backlinks and measure everything in Search Console.

### 1.4 Non-goals (v1)
Accounts, payments, dynamic (trackable) QR codes, server-side storage, a blog at scale, or translations. All of these come later.

---

## 2. Keyword and market snapshot

### 2.1 Demand (from the CSV and Search Atlas)

| Group | Example keywords | Monthly volume | 12-mo trend | KD |
|---|---|---|---|---|
| Head group | bulk qr code generator, qr code bulk generator, qr code generator bulk | ~90.5K | 74K → 135K (rising) | 29–32 |
| Free group | bulk qr code generator free, free bulk qr code generator | ~5.4K | 2.4K → 6.6K | 9 ("free bulk qr code generator") |
| Word-order variant | qr bulk code generator | ~1.3K | 880 → 1.9K | n/a |
| Barcode | bulk qr code barcode generator | ~390 | 140 → 480 | n/a |
| Excel / Sheets | from excel (320), excel (210), google sheets (70) | ~600 combined | flat | 52 (excel) |

Data-quality notes (read before trusting any number):
- **Rows with identical volume are one Google bucket, not separate demand.** For example, "qr code bulk generator" and "qr code generator bulk" both show 90,500. Do not add them together (the raw CSV sums to ~195K, which is inflated).
- The average of the 12 monthly values in the CSV is ~95.4K, which matches the Search Atlas headline. So the headline and the CSV agree with each other.
- **Geography:** Search Atlas shows India at ~45% (60.5K of 135K), the US at ~1K, UK ~390, Canada ~90, Germany ~70, Australia ~70. Most volume is in markets that monetize lower with ads.
- **Unresolved conflict:** the Search Atlas "variations" panel showed only 1K and 880 for two word-order variants, and estimated ~60 monthly clicks for position 1. That does not square with a 90K bucket. Plan to settle it with real Search Console data after launch.
- KD values exist for only four rows in the CSV. Pull the rest before prioritising.

### 2.2 SERP and competitor snapshot

| Where | What ranks | Takeaway |
|---|---|---|
| Worldwide view (Search Atlas) | GitHub repo, 2× StackOverflow, 2× Microsoft Store, Google Play, Instagram reel, and one web tool (supertoolsonline.com, #4) | Format gap: few real web tools |
| UK view (your Google) | QRExplore.com at #1 | A real, working tool is #1 |

**QRExplore.com (UK #1):** functional bulk generator (paste list or CSV, ZIP download, options). Weaknesses: free cap of 100 codes, email/credits for more, states it stores a record of every code and the IP address, dated UI. It points users to **BulkQR.com** (same team, "modern" version), which is the competitor to study next.


### 2.3 Positioning (what we do better)
1. **Unlimited and free**, no signup, no email.
2. **Private**: everything runs in the browser; nothing is uploaded or stored.
3. **Fast and modern**: instant preview, works on mobile, clean UX.
4. **Flexible**: pick the column, name files from a column, sizes, colours, error correction, PNG/SVG, logo.
5. **Helpful extras**: sample CSV/Excel templates, print-size tips (information gain; see §5.3).

---

## 3. Information architecture and keyword clustering

### 3.1 Clustering method
For any two keywords, compare the Google top 10s. If **3–4 or more URLs overlap**, Google treats them as one topic, so they go on **one page**. If the results are mostly different, they need **separate pages**. (This rule of thumb is mine, not Backlinko's.) The assignments below are provisional until the SERP-overlap check is done.

### 3.2 Pillar and cluster model (adapted from Backlinko)
Backlinko's pillar-page approach, in short:
- A **pillar** covers a broad topic and targets its broad primary keyword. **Cluster pages** go deep on subtopics and target long-tail secondary keywords.
- Link **both ways**: the pillar links to each cluster page, and each cluster page links back to the pillar.
- Every page must be able to stand on its own and add value without the others.
- Leave pillar content **ungated** (fully crawlable, no email wall). Use a table of contents, short sections, clear headings and calls to action.
- Pick cluster topics by reader value first, then check volume and difficulty. Zero-volume subtopics can still be worth a page if they are relevant and fit the cluster.

**How we apply it here:** because searchers want the *tool*, the **main tool page is the pillar** (tool on top, long-form content below). Cluster pages are input-specific and feature-specific tool pages, plus a few how-to guides.

### 3.3 Site map

| Priority | Page | URL | Primary keyword | Supporting keywords (from CSV) | Phase |
|---|---|---|---|---|---|
| P0 | Home / tools hub | `/` | brand + "online tools" | n/a (links to main tool) | 1 |
| P0 | **Pillar: main tool page** | `/bulk-qr-code-generator` | bulk qr code generator | qr code bulk generator, qr code generator bulk, qr bulk code generator, qr code generator in bulk, qr code generator bulk create. **Free:** free bulk qr code generator (KD 9), bulk qr code generator free, qr code generator bulk free, qr code bulk generator free. **Online:** online bulk qr code generator, bulk qr code generator online, bulk qr code generator free online, bulk qr code generator online free | 1 |
| P0 | Main page sections (not separate pages yet) | same URL | n/a | with text, with logo, with logo free, download (as "no download needed") | 1 |
| P1 | Cluster: Excel / CSV / Sheets | `/bulk-qr-code-generator-from-excel` | bulk qr code generator from excel | bulk qr code generator excel, in excel, free bulk qr code generator excel, in google sheets (own page if its SERP differs) | 2 |
| P2 | Cluster: barcodes | `/bulk-barcode-and-qr-code-generator` | bulk qr code barcode generator | (research more barcode terms) | 3 |
| P2 | Cluster: vCard | `/bulk-vcard-qr-code-generator` | bulk vcard qr code generator | n/a (20 searches; optional) | 3 |
| P2 | Comparison | `/best-bulk-qr-code-generators` | best bulk qr code generator | (needs research; keep factual and fair) | 3 |
| P1–P2 | How-to guides (need keyword research first, not in the CSV) | `/guides/...` | e.g. how to make qr codes in bulk, qr code print size, error correction levels | n/a | 2–3 |

**Not targeting as pages:**
- Desktop-software intent (software, free download, offline, "vovsoft ..."): different SERP. Answer in the FAQ ("no install needed"; optionally "works offline" if you add a PWA).
- Noise: "bulk qr code generator rw", "suitable ...", "type ...", and "bulk qr code generator 128" (unclear; may mean Code 128 barcodes).

Full row-by-row mapping is in **Appendix A**.

### 3.4 Internal linking rules
- Pillar ↔ each cluster page (two-way), with descriptive anchor text (never "click here").
- Each new page links to 2–5 relevant pages on the site.
- Breadcrumbs on every page below the home page.
- Header nav: Home, Bulk QR Code Generator, Guides. Footer: all tool pages, About, Privacy, Contact.
- A "related tools / related guides" block on every tool page.

### 3.5 URL rules
Lowercase, hyphens, the keyword in the URL, no parameters or dates. Backlinko reports that URLs containing the target keyword got a higher click-through rate in their study (45% higher). Keep one canonical URL per page; pick a trailing-slash policy and stick to it. **Canonical host: `qrstud.com` (no `www`).** `www.qrstud.com` redirects permanently to it. (This is the default; flip it only if you prefer `www`, and then change every check that mentions it.)

---

## 4. Product requirements

### 4.1 Users and jobs
- **Event/ticket organisers, inventory and asset managers, label makers, marketers, teachers:** "I have a list of N things. I need N QR codes, named sensibly, in one download."
- **Developers/analysts:** a quick no-code way to do what a script does.

### 4.2 Functional requirements

**MVP (P0)**
- FR-1 Input: paste (one item per line), upload CSV, upload XLSX, drag and drop.
- FR-2 Choose which column holds the QR content; optionally a column for the file name.
- FR-3 Preview grid (first N codes) and total count. Trim whitespace, skip empties, optional de-duplicate, per-row errors (e.g. content too long for a QR code).
- FR-4 Options: size (px), margin, error correction (L/M/Q/H), foreground and background colour.
- FR-5 Output: PNG; download all as **ZIP**; download a single code; safe file names (row number or a column value).
- FR-6 Generation stays responsive (Web Worker or chunked async), with progress and cancel.
- FR-7 **Privacy:** all processing is local; no user data is sent anywhere; a visible privacy note.
- FR-8 Batch size: set a tested soft cap at launch (for example a few thousand codes), show a friendly message above it, and no signup at any size.
- FR-9 Sample CSV/XLSX download and a "try an example" button.
- FR-10 Mobile-first layout, keyboard accessible, labelled controls.

**P1**
SVG output; centre logo (auto-raise error correction); text caption under each code ("with text"); label-sheet PDF; other content types (vCard, Wi-Fi, URL helpers); Google Sheets paste (tab-separated); remember settings in the browser.

**Later**
Barcodes (Code 128, EAN, etc.) for the barcode page; PWA/offline.

### 4.3 Non-functional requirements
- **Core Web Vitals (Google's "good" thresholds, mobile, 75th percentile):** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
- Initial JavaScript kept small; heavy libraries loaded only when the user acts.
- Accessibility target: WCAG 2.2 AA.
- Browsers: current evergreen browsers and iOS Safari.
- No third-party scripts above the fold.
- Footer attribution that "QR Code" is a registered trademark of Denso Wave Incorporated (as competitors do), and no wording that implies affiliation.

### 4.4 Suggested libraries (evaluate size and licence before choosing)
A QR generator (`qrcode`, or `qr-code-styling` if you want logos/styles), `jszip` for the ZIP, `papaparse` for CSV, an XLSX reader (SheetJS from its official distribution, or `read-excel-file`).

---

## 5. SEO requirements (adapted from Backlinko)

### 5.1 Keyword selection rules
- Pick keywords that are **relevant to the product** and match **search intent**. Backlinko treats intent as one of Google's ranking factors.
- There is **no magic volume number**: "good" depends on niche, intent and competition. Judge each keyword in context.
- New sites should lean **long-tail**: lower volume, lower competition, easier first wins.
- Look for terms where competitors rank on **page 2 or the bottom of page 1**: proven demand, weak incumbents.
- When tools disagree on volume, pick **one reputable source of truth**, follow relative trends, and cross-check with Google Trends.
- Look for **beatable SERPs**, not just low KD: thin content, slow mobile pages, the keyword missing from titles, low-authority domains.
- Mine Reddit, Quora, forums, Google Suggest, People Also Ask and Related Searches for the exact phrasing people use.

### 5.2 On-page rules (apply to every page)
- Keyword in the **URL**, in the **H1**, and within the **first ~150 words**.
- **Title tag:** keyword at the front when it reads naturally; add modifiers (Free, Unlimited, No Signup). Keep it about 60 characters.
- Headings (H2/H3) read like a table of contents.
- Use natural **variants and related terms** (from Appendix A). Do not repeat the exact keyword mechanically.
- Descriptive image file names and alt text.
- **Internal links:** 2–5 per page, descriptive anchors. **External links** to authoritative sources (for example the QR code standard) where it helps readers.
- Short paragraphs, white space, scannable layout; table of contents on long pages; calls to action within the content.

### 5.3 Content rules
- **Chunk** content into short, quotable sections.
- **Add information gain**: don't just rewrite what the top results say. Ideas for this site:
  1. Free CSV/Excel templates and a sample ZIP.
  2. A print-size and scan-distance guide backed by **your own tests**.
  3. Error-correction vs. density demo.
  4. Label-sheet templates.
  5. A real benchmark ("how long 1,000 codes take in the browser").
- Prefer formats that are working now: expert-written, original data, real examples, evergreen.
- Use visuals: a short GIF/video of the flow, annotated screenshots.
- **E-E-A-T basics:** About page with a real person or company, Contact, Privacy policy, "last updated" dates, a changelog.
- Answer the questions people ask (People Also Ask, Reddit) in a visible FAQ.

### 5.4 Technical SEO rules
- Set up **Google Search Console** and **Bing Webmaster Tools** on day one; submit the sitemap; use URL Inspection on key pages.
- Fix crawl and indexing errors; make sure nothing important is blocked or `noindex`.
- **Mobile-first**: test on a real phone and in PageSpeed Insights.
- **HTTPS** with 301 redirects (never 302) from http and from the non-preferred host.
- **Core Web Vitals** (LCP, INP, CLS) monitored in PageSpeed Insights and Search Console.
- **Structured data** and validation with the Rich Results Test.
- Crawl the site with a crawler (the free tier of Screaming Frog covers 500 URLs) to catch broken links.
- Don't block AI retrieval bots (see §5.6).

### 5.5 Link-building plan
Backlinko's ideas, applied to a tool site:
1. **Reverse-engineer competitor links** (QRExplore, BulkQR, supertoolsonline): find roundup posts, directories and tutorials you can also earn.
2. **Linkable assets:** original data (print/scan tests, benchmarks), free templates, a genuinely useful free tool.
3. **Expert-quote platforms** for journalists (Backlinko names Connectively/HARO, Featured and MentionMatch) when you have real expertise to share.
4. **Podcasts and guest content** in adjacent niches: events, small business, inventory, education.
5. **Mention creators** in your guides and tell them.
6. Tool-site extras (mine, not Backlinko's): free-tool directories; open-source the client-side generator core on GitHub with a README that links back; genuinely helpful answers on forums or Q&A sites where self-promotion is allowed (disclose, follow the rules, never spam).
- Target: first 10 referring domains in ~3 months (a working target, not a forecast).

### 5.6 AI search (lighter version for a new site)
- **Don't block AI retrieval crawlers** in `robots.txt` (for example OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot).
- Build **answer-first sections**: a plain-language definition, a short "how to make QR codes in bulk" steps list, a table of options, a short FAQ. These are easy for people and AI tools to quote.
- Each month, run a small prompt list ("best free bulk QR code generator", "how to make QR codes in bulk from Excel") in the major AI tools, log whether the site is mentioned or cited, and note which sources get cited in this category.

### 5.7 International (worldwide targeting)
- One `.com`; English first, no geo-targeting.
- Later, translate into Spanish, Portuguese, German, French, Hindi, etc. Check per-language volumes first. Use locale subfolders (`/es/`, `/pt/` ...) with `hreflang`.
- Check SERPs in the countries that carry most of the volume (pull the full country breakdown and cover about 80% of it) before and after launch. One page can rank in many countries at once; you do not need a page per country.
- Keep pages light for mobile users on slower connections.

### 5.8 Measurement
- **Tools:** Search Console, Bing Webmaster Tools, a rank tracker for 5–10 target keywords, and analytics (consider a cookieless option to keep the privacy promise simple; if you use cookie-based analytics, check UK/EU consent rules).
- **KPIs / working targets (re-evaluate monthly):**
  - All P0/P1 URLs indexed within ~2 weeks of launch.
  - Impressions and average position for the main cluster trending up month on month in Search Console.
  - Core Web Vitals "good" on all pages.
  - Tool engagement: generate-rate and ZIP-download-rate (set the baseline in month 1).
  - Referring domains (see §5.5).
- **Quick wins after launch:** in Search Console, look for queries where the site sits around positions 8–30 and improve those pages first.

---

## 6. Next.js implementation

### 6.1 Rendering strategy
- App Router, TypeScript, Tailwind CSS (or your preferred CSS).
- **All content pages are statically generated**: full HTML for crawlers, no client-rendering of content.
- The tool is a **client component** island. Heavy libraries (QR, ZIP, XLSX) are loaded with dynamic `import()` only when the user starts a batch.
- Reserve space for the tool so the layout does not shift (CLS).
- Fonts via `next/font`; images via `next/image`; any third-party script via `next/script` with a lazy strategy.
- Deploy on Vercel for simplicity. Because there is no backend, `output: "export"` plus any static host/CDN also works (no ISR, and image optimisation needs a workaround).

### 6.1a Rendering decision (read this first)

**Decision: static generation (SSG) for every content page, with the tool as a client-side island. Not client-side rendering (CSR) for content, and not per-request SSR either.**

Why:
- Googlebot can run JavaScript, but rendering may happen later than the first crawl. SSG puts the text, headings, links, metadata and JSON-LD in the very first HTML response, so indexing is reliable and fast.
- Google's guidance favours server-side or static rendering over pure client-side rendering for pages that need to rank, and the Next.js docs treat static generation as the best fit for SEO-critical pages.
- **Honest note:** Google does not give a ranking bonus for SSR or SSG itself. The gains are indirect: dependable indexing, a fast LCP (a Core Web Vitals signal), and content that Bing and AI crawlers can read even if they don't run JavaScript well.
- Per-request SSR adds server cost and latency for no benefit here, because the page copy never changes per visitor.
- The tool itself needs the browser (file reading, Web Worker, canvas), so it is client-only by nature. That is fine because none of the page's text depends on it.

Rules for the agent:
1. Every `page.tsx` is a Server Component. Only `BulkQrTool` and other interactive widgets carry `'use client'`.
2. All headings, copy, FAQ, internal links, metadata and JSON-LD are present in the static HTML.
3. Content pages never use `export const dynamic = "force-dynamic"`, `cookies()`, `headers()` or `searchParams` (these force per-request rendering).
4. Never fetch page copy in `useEffect` or show it only after hydration.
5. Never wrap SEO content in `dynamic(..., { ssr: false })`. Only purely interactive widgets that add no indexable text may use it.
6. `noindex`, canonical and other robots directives live in the server-rendered HTML or headers. Removing `noindex` with client-side JavaScript does not work.
7. Use ISR (`revalidate`) only if you later add content that changes often (for example a guides index). Otherwise stay fully static.
8. Verify with `curl`, view-source, and Search Console URL Inspection (see NJ-15 to NJ-22).

Sources (secondary summaries of Google's JavaScript SEO documentation; read Google's own "JavaScript SEO basics" page for the primary source): https://seojuice.com/blog/javascript-seo/ · https://somethinginc.com/blog/javascript-seo-rendering-spa/ · https://www.w3era.com/blog/seo/javascript-seo-guide/

### 6.2 Suggested structure

```
app/
  layout.tsx                         # fonts, metadataBase, title template
  page.tsx                           # home / tools hub
  bulk-qr-code-generator/page.tsx    # pillar
  bulk-qr-code-generator-from-excel/page.tsx
  guides/[slug]/page.tsx             # MDX guides
  sitemap.ts
  robots.ts
components/
  tools/BulkQrTool.tsx               # 'use client'
  seo/JsonLd.tsx
  content/{Faq,HowItWorks,Breadcrumbs,RelatedLinks}.tsx
content/guides/*.mdx
lib/seo.ts                           # metadata + JSON-LD helpers
```

### 6.3 Root layout and metadata

```tsx
// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://qrstud.com"),
  title: { default: "QR Stud – Free Online Tools", template: "%s | QR Stud" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

```tsx
// app/bulk-qr-code-generator/page.tsx
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { JsonLd } from "@/components/seo/JsonLd";

const BulkQrTool = dynamic(() => import("@/components/tools/BulkQrTool"), {
  loading: () => <div style={{ minHeight: 480 }} aria-busy="true" />, // reserves space, avoids layout shift
});

export const metadata: Metadata = {
  // `absolute` skips the layout's title template so the title stays ~60 chars
  title: { absolute: "Free Bulk QR Code Generator – Unlimited, No Signup" },
  description:
    "Generate hundreds of QR codes at once from a list, CSV or Excel file. Free, unlimited, no signup. Runs in your browser, so your data stays private.",
  alternates: { canonical: "/bulk-qr-code-generator" },
  openGraph: { type: "website", url: "/bulk-qr-code-generator" },
};

export default function Page() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Bulk QR Code Generator",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any (web browser)",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <h1>Free Bulk QR Code Generator</h1>
      {/* one-sentence value prop containing the keyword, then the tool, then long-form sections */}
      <BulkQrTool />
    </main>
  );
}
```

```tsx
// components/seo/JsonLd.tsx
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
```

```ts
// app/sitemap.ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://qrstud.com";
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/bulk-qr-code-generator`, lastModified: new Date() },
    { url: `${base}/bulk-qr-code-generator-from-excel`, lastModified: new Date() },
  ];
}
```

```ts
// app/robots.ts  (does not block AI retrieval crawlers)
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://qrstud.com"}/sitemap.xml`,
  };
}
```

Structured data notes: `WebApplication` + `BreadcrumbList` are the safe defaults. FAQ markup is optional: only add it if it matches visible content, and don't count on a rich result. Validate everything with Google's Rich Results Test.

### 6.4 Performance tactics
- Dynamic-import the QR, ZIP and XLSX libraries on first use; run generation in a Web Worker so the main thread stays free (good for INP).
- Skeleton with fixed height for the tool; no layout jumps when it hydrates.
- No ads or chat widgets above the fold; if ads come later, reserve their space and lazy-load them.
- Preload only the critical font; use `font-display: swap`.
- Keep the home and tool pages free of large images; use SVG/CSS illustrations.

### 6.5 Content authoring
MDX for guides (`@next/mdx` or a content layer), with reusable `Faq`, `HowItWorks`, `RelatedLinks` and `Breadcrumbs` components so every page gets the same SEO building blocks.

### 6.6 i18n (later)
Add a `[lang]` segment, `generateStaticParams` for the locale list, translated UI strings and content, and `alternates.languages` for hreflang.

---

## 7. Page spec: the pillar page (`/bulk-qr-code-generator`)

**Title:** Free Bulk QR Code Generator – Unlimited, No Signup
**H1:** Free Bulk QR Code Generator
**Meta description:** see §6.3.

**Section order**
1. H1 + one-sentence value proposition (contains the main keyword).
2. **The tool** (paste / upload / options / preview / ZIP download).
3. **How it works**: 3 short steps (answer-first, easy to quote).
4. **Options**: sizes, error correction, colours, logo, captions ("with text"), formats.
5. **From Excel, CSV and Google Sheets** → link to the cluster page.
6. **Use cases**: events and tickets, inventory and asset tags, product packaging, labels, classrooms, menus.
7. **Privacy**: runs in your browser; nothing uploaded.
8. **Free vs paid bulk QR tools**: neutral, factual comparison table.
9. **Print and scanning tips** (information gain; ideally from your own tests).
10. **FAQ** (visible; built from People Also Ask and forum questions; include "do I need to download software?").
11. **Related tools and guides** (internal links).
12. Footer: trademark note, Privacy, About, Contact.

**Definition of done (every page):** title and meta set, canonical set, one H1, keyword in URL/H1/first 150 words, 2–5 internal links, images with alt text, structured data validated, in the sitemap, passes mobile PageSpeed, indexed in Search Console.

---

## 8. Roadmap

**Phase 0: validate (1–2 days)**
- [ ] Check the SERP in the top countries by volume (use the location selector in Search Atlas) until about 80% of the volume is covered.
- [ ] Open QRExplore, BulkQR.com and supertoolsonline; note limits, UX gaps and features.
- [ ] Check referring domains per page for each, in a second backlink tool.
- [ ] Confirm clusters with the SERP-overlap rule (§3.1).
- [ ] Pull missing KD values; research CSV/Excel/Sheets and barcode keywords; use the chosen brand (QR Stud on `qrstud.com`).

**Phase 1: MVP (about weeks 1–2)**
- [ ] Home, pillar page (tool + content), About, Privacy, Contact.
- [ ] Search Console + Bing Webmaster Tools, sitemap, robots, structured data.
- [ ] Deploy, request indexing, record baseline Core Web Vitals.

**Phase 2: cluster (about weeks 3–6)**
- [ ] Excel/CSV/Sheets cluster page; sample templates; FAQ expansion.
- [ ] 2–3 guides (keyword research first).
- [ ] First outreach: directories, competitor-link targets, one linkable asset (your own print/scan test).

**Phase 3: expand (about weeks 6–12+)**
- [ ] Barcode and vCard pages; comparison page.
- [ ] Translations (check volumes first).
- [ ] More tools in the same pattern; monthly AI-visibility check and Search Console review.

(Timelines are estimates, not commitments.)

---

## 9. Risks and open questions

| Risk | Mitigation |
|---|---|
| Different SERPs by country; the UK has a real tool at #1 | Check the SERP in the top countries by volume before committing; aim for one page that ranks in all of them |
| Volume data conflicts and India-heavy demand | Re-baseline with Search Console; don't forecast revenue from headline volume |
| Competitors (QRExplore, BulkQR) may have aged links | Compare referring domains per page; build a better tool plus link assets |
| New domain has no trust | Be patient; get indexed fast; earn a few real links early |
| Large batches may freeze the browser | Web Worker, chunking, tested soft cap, progress and cancel |
| Low-monetizing traffic mix (ads) | Decide the monetization model early (see below) |
| "QR Code" is a registered trademark | Include the attribution; avoid implying affiliation |
| Analytics and consent (UK/EU visitors) | Prefer cookieless analytics; check consent rules (this is not legal advice) |
| Search and AI changes | Keep content genuinely useful; review monthly |

**Open questions**
1. Brand name: QR Stud (confirmed; the domain is `qrstud.com`).
2. Monetization: ads, affiliate, a paid pro tier, or none at first?
3. Worldwide is the target; which countries should rank tracking and reporting cover first (top countries by volume)?
4. Which languages, and when?
5. Who writes and updates the content?
6. Analytics choice (cookieless vs GA4)?

---

## Appendix A — Keyword mapping (all 34 CSV rows)

Volumes are Google Ads–style monthly figures. Rows with the same volume belong to one grouped bucket; don't add them. KD is shown only where the CSV has it.

| Keyword | Vol/mo | KD | CPC (USD) | 12-mo trend | Page / action |
|---|---:|---:|---:|---|---|
| qr code bulk generator | 90,500 | — | 1.03 | 74,000 → 135,000 | P1 `/bulk-qr-code-generator` (word-order variant) |
| qr code generator bulk | 90,500 | 32 | 1.03 | 74,000 → 135,000 | P1 `/bulk-qr-code-generator` (word-order variant) |
| bulk qr code generator free | 5,400 | — | 1.01 | 2,400 → 6,600 | P1 `/bulk-qr-code-generator` (free; use in title/H1) |
| free bulk qr code generator | 5,400 | 9 | 1.01 | 2,400 → 6,600 | P1 `/bulk-qr-code-generator` (free; KD 9, title target) |
| qr bulk code generator | 1,300 | — | — | 880 → 1,900 | P1 `/bulk-qr-code-generator` (word-order variant) |
| bulk qr code barcode generator | 390 | — | — | 140 → 480 | P3 `/bulk-barcode-and-qr-code-generator` |
| bulk qr code generator from excel | 320 | — | 1.74 | 260 → 320 | P2 `/bulk-qr-code-generator-from-excel` (primary) |
| bulk qr code generator excel | 210 | 52 | 1.02 | 320 → 320 | P2 `/bulk-qr-code-generator-from-excel` |
| bulk qr code generator rw | 170 | — | 0.28 | 0 → 480 | Ignore (unclear; check before using) |
| bulk qr code generator with text | 140 | — | — | 210 → 110 | P1 `/bulk-qr-code-generator` section: captions / text |
| qr code generator bulk free | 140 | — | — | 110 → 260 | P1 `/bulk-qr-code-generator` (free) |
| online bulk qr code generator | 110 | — | — | 140 → 70 | P1 `/bulk-qr-code-generator` (online) |
| bulk qr code generator free online | 110 | — | — | 110 → 70 | P1 `/bulk-qr-code-generator` (online + free) |
| bulk qr code generator online | 70 | — | — | 70 → 90 | P1 `/bulk-qr-code-generator` (online) |
| bulk qr code generator in google sheets | 70 | — | — | 90 → 30 | P2 section, or own page if SERP differs |
| vovsoft bulk qr code generator | 50 | — | 1.01 | 40 → 20 | Ignore (competitor brand); study competitor |
| qr code bulk generator free | 50 | — | 1.28 | 20 → 110 | P1 `/bulk-qr-code-generator` (free) |
| bulk qr code generator download | 50 | — | — | 40 → 90 | P1 `/bulk-qr-code-generator` section: 'no download needed' |
| bulk qr code generator online free | 50 | — | — | 90 → 40 | P1 `/bulk-qr-code-generator` (online + free) |
| qr code generator in bulk | 40 | — | 1.26 | 20 → 50 | P1 `/bulk-qr-code-generator` (variant) |
| bulk qr code generator with logo | 30 | — | — | 30 → 50 | P1 `/bulk-qr-code-generator` section: logo |
| qr code generator bulk create | 20 | — | — | 20 → 30 | P1 `/bulk-qr-code-generator` (variant) |
| bulk vcard qr code generator | 20 | — | — | 20 → 10 | P3 `/bulk-vcard-qr-code-generator` (optional) |
| bulk qr code generator in excel | 10 | — | — | 10 → 0 | P2 `/bulk-qr-code-generator-from-excel` |
| bulk qr code generator offline | 10 | — | — | 10 → 10 | Skip as page; FAQ / optional PWA |
| best bulk qr code generator | 10 | — | — | 10 → 30 | P3 comparison page (needs research) |
| bulk qr code generator software | 10 | — | — | 10 → 10 | Skip as page; FAQ (software intent) |
| bulk qr code generator free download | 10 | — | — | 10 → 10 | Skip as page; FAQ (software intent) |
| bulk qr code generator software free | 10 | — | — | 0 → 0 | Skip as page; FAQ (software intent) |
| free bulk qr code generator excel | 10 | — | — | 10 → 0 | P2 `/bulk-qr-code-generator-from-excel` |
| bulk qr code generator with logo free | 10 | — | — | 10 → 10 | P1 `/bulk-qr-code-generator` section: logo |
| suitable bulk qr code generator | 0 | — | — | n/a | Ignore (noise, 0 volume) |
| type bulk qr code generator | 0 | — | — | n/a | Ignore (noise, 0 volume) |
| bulk qr code generator 128 | 0 | 28 | — | n/a | Ignore for now (ambiguous; maybe Code 128 barcodes) |

The head term **"bulk qr code generator"** itself is not a row in the CSV; it shares the ~90.5K bucket with its word-order variants (Search Atlas headline: ~95.4K average, 135K latest).

---

## Appendix B — Backlinko sources and how they were used

| Source | Used for |
|---|---|
| Backlinko, *The Complete SEO Checklist* — https://backlinko.com/seo-checklist | Keyword research steps, on-page rules, content rules (information gain, chunking, multimedia), technical SEO checks, link-building tactics, AI search checks, measurement |
| Backlinko, *Free Keyword Research Tool / keyword research guide* — https://backlinko.com/tools/keyword | Keyword selection rules (intent, no magic volume, long-tail for new sites, competitor page-2 keywords, source-of-truth tool, SERP weak spots) |
| Backlinko, *Pillar Pages: How to Create One + Examples* — https://backlinko.com/pillar-pages | Pillar and cluster model, two-way linking, standalone pages, ungated content, layout and CTA guidance |

The recommendations above are summarised and adapted to this project in my own words; read the originals for the full detail and examples. Items marked "mine" (SERP-overlap rule, tool-site link ideas, Next.js implementation, international advice) are not from Backlinko.

## Appendix C — Pre-launch checklist
**Status snapshot — 9 October 2026.** Each status below includes one-line evidence from the repository or a local production check. `PARTIAL` and `NEEDS HUMAN` items are not launch-ready claims.

- [~] **PARTIAL** — Title, meta description, canonical, one H1 per page. **Evidence:** `npm run build` passed; local production curl returned HTTP 200 and one H1 for the checked public routes, while a complete metadata-length audit remains.
- [~] **PARTIAL** — Keyword in URL, H1 and first 150 words; variants used naturally. **Evidence:** primary tool and Excel routes contain the target phrase in `app/*/page.tsx`; every supporting keyword still needs a page-by-page audit.
- [~] **PARTIAL** — 2–5 internal links per page; breadcrumbs; pillar ↔ cluster links. **Evidence:** `components/content/editorial-page.tsx` provides breadcrumbs and related links, and the Excel/pillar cross-links exist; all route counts still need recording.
- [~] **PARTIAL** — Images have descriptive names, alt text, width/height, and appropriate loading. **Evidence:** `next/image` is used in `components/site/site-header.tsx`, `components/tools/bulk-qr-tool.tsx`, and `components/ui/artwork-icon.tsx`; a complete asset audit remains.
- [x] **PASS** — Sitemap and robots are live; AI retrieval bots are not blocked. **Evidence:** `app/robots.ts` allows `*` and points to `https://qrstud.com/sitemap.xml`; local production returned robots text and a 1,333-byte sitemap.
- [ ] **NEEDS HUMAN** — HTTPS, permanent redirects, and one canonical host. **Evidence:** this requires live Cloudflare/Vercel DNS, certificate, and redirect checks; it cannot be proven from localhost.
- [ ] **FAIL** — Core Web Vitals pass on mobile with no layout shift. **Evidence:** the recorded mobile Lighthouse home LCP was 2.88s after the transition change, above the PRD target of 2.5s; CLS and field data still need a full audit.
- [ ] **NEEDS HUMAN** — Structured data validated in the Rich Results Test. **Evidence:** structured-data components and article schema exist in the code, but no external Rich Results validation receipt is recorded.
- [ ] **NEEDS HUMAN** — Search Console and Bing Webmaster Tools verified; sitemap submitted. **Evidence:** these require access to the live webmaster accounts and are not verifiable in the local repository.
- [x] **PASS** — About, Contact, Privacy pages and trademark note in the footer. **Evidence:** local production returned HTTP 200 with one H1 for all three pages; `components/site/site-footer.tsx:9` contains the DENSO WAVE attribution.
- [x] **PASS** — Sample CSV/XLSX templates are available and FAQ/content guidance exists. **Evidence:** `public/samples/products.csv`, `public/samples/products.xlsx`, and FAQ/guide content are present; production build passed.

---

## 10. Implementation verification checklists (agent handoff)

> Give this section, together with the rest of this PRD, to the agent that builds or reviews the site. It follows the PRD order (§1 to §9), then adds page-by-page build checklists (one per page, with its keyword) and a domain/deployment checklist (Cloudflare + Vercel).

### 10.0 Rules for the agent

- Work top to bottom. Do not skip items.
- Tick an item only after verifying it in the code, the build output or the running site. Never tick from memory or assumption.
- Record evidence for every item: file path and line, command output, or the URL checked.
- If an item fails or is partly done, mark it `FAIL` or `PARTIAL`, say why, and either fix it and re-verify or write the fix needed.
- If an item cannot be verified (needs a paid tool or a human), mark it `NEEDS HUMAN` and say exactly what to check.
- Never invent data (volumes, KD, backlinks, scores). Use only what is in this PRD or what a real tool returns.
- Items marked **(P1)** or **(Later)** are not required for launch. Verify they are either absent or clearly flagged, not half-built.
- Files under `docs/` (`keywords.csv`, `serp-notes.md`, `ai-visibility.md`, plus any research notes and screenshots) do not exist yet. Create them in the repo as you go; creating them is part of the work.
- Finish with the report in §10.13.

Useful commands (the domain is `qrstud.com`):

```bash
npm run build && npx tsc --noEmit && npm run lint        # must pass with zero errors
curl -sI https://qrstud.com/ | head -n 20                # status code, redirects, headers
curl -s https://qrstud.com/bulk-qr-code-generator | grep -io "<h1[^>]*>"   # H1 present in server HTML
curl -s https://qrstud.com/robots.txt
curl -s https://qrstud.com/sitemap.xml
dig +short qrstud.com                                    # must NOT show Cloudflare IPs while records are DNS-only
```

---

### 10.1 Project setup and hygiene (§6.1, §6.2)

- [ ] **SET-01** Next.js App Router with TypeScript; routes live in `app/` (no leftover `pages/`).
- [ ] **SET-02** Folder structure matches §6.2 (`components/tools`, `components/seo`, `components/content`, `content/guides`, `lib/seo.ts`), or every deviation is documented in the README.
- [ ] **SET-03** `npm run build`, `tsc --noEmit` and lint all pass with zero errors.
- [ ] **SET-04** Build output shows all content pages as static (not server-rendered on demand).
- [ ] **SET-05** No secrets in the repo; `.env.example` lists `NEXT_PUBLIC_SITE_URL`.
- [ ] **SET-06** One source of truth for the site URL (the env var). It feeds `metadataBase`, canonicals, sitemap, robots and JSON-LD. No hard-coded domain strings remain in components or pages (grep the repo for `qrstud.com`; it may appear only as the env-var fallback).
- [ ] **SET-07** Libraries chosen (QR, ZIP, CSV, XLSX) are listed in the README with licence and bundle size noted.
- [ ] **SET-08** README explains how to run, build, deploy, and where the SEO config lives.
- [ ] **SET-09** Favicon, `apple-touch-icon` and web manifest exist; `theme-color` set.
- [ ] **SET-10** Custom `not-found.tsx` (404) exists, returns a real 404 status, and links to the main tool.

---

### 10.2 §1 Scope and positioning

- [ ] **SCO-01** The product is a free, browser-based bulk QR generator: paste a list or upload CSV/XLSX, then download a ZIP.
- [ ] **SCO-02** None of these exist (non-goals): accounts or logins, payments, dynamic/trackable QR codes, server-side storage of user data.
- [ ] **SCO-03** No translated locales are live yet (preparation only, see §6.6).
- [ ] **SCO-04** The five positioning claims appear on the main page and are all TRUE in the product: free, no signup or email, private (nothing uploaded), fast/modern, flexible options.
- [ ] **SCO-05** Honesty check on "Unlimited": if FR-8 sets a soft cap, either remove the cap or change the word "Unlimited" in the title, H1 and meta description so it matches reality (for example "No Signup, No Paywall" and state the tested batch size on the page).
- [ ] **SCO-06** The page states the batch limit (if any) in plain words near the tool.

---

### 10.3 §2 Keyword and market data (research tasks; needs an SEO tool or a human)

- [ ] **RES-01** The Appendix A table is saved in the repo (create `docs/keywords.csv`; it does not exist yet) and matches the 34-row CSV.
- [ ] **RES-02** Any volume totals treat rows with identical volume as one bucket (no double counting).
- [ ] **RES-03** Missing KD values are pulled for every keyword assigned to a P0/P1 page and stored in the same file.
- [ ] **RES-04** The SERP for "bulk qr code generator" is captured worldwide, not just for a few countries. Pull the full country breakdown for the keyword from the SEO tool (the PDF's country list covers only part of the worldwide total), then check the SERP in the top countries until about 80% of the volume is covered. Start with India, US, UK, Canada, Germany and Australia, then add whatever else the data shows. For each country record the top 10 URLs and the page type of each (tool, app listing, repo, Q&A, video). Create `docs/serp-notes.md` in the repo and save the notes there (this file does not exist yet; the agent creates it).
- [ ] **RES-05** Referring domains per ranking page recorded for QRExplore, BulkQR.com and supertoolsonline, using a second backlink tool as a cross-check (DR alone is unreliable here).
- [ ] **RES-06** Each competitor tool was opened and tested; free cap, signup, privacy statement, UX gaps and missing features written down.
- [ ] **RES-07** The SERP-overlap rule (§3.1) was run on every pair of keywords that share a page or might; the decision is recorded.
- [ ] **RES-08** Missing keyword research done and added: csv to qr code, excel to qr code, qr code generator from csv, google sheets terms, barcode terms, and guide topics.
- [ ] **RES-09** The volume conflict (90.5K bucket vs 1K/880 vs ~60 clicks at #1) is noted in `docs/` with a plan to settle it using Search Console.
- [ ] **RES-10** Competitor keywords sitting on page 2 or the bottom of page 1 were found (Keyword Gap) and added to the backlog.

---

### 10.4 §3 Information architecture, clustering, links and URLs

- [ ] **IA-01** Routes exist exactly as in §3.3: `/`, `/bulk-qr-code-generator`, then `/bulk-qr-code-generator-from-excel` and `/guides/[slug]` once their phase is reached. Later pages are absent or `noindex` until built.
- [ ] **IA-02** Every URL is lowercase, hyphenated, contains the keyword, has no parameters, dates or underscores. The trailing-slash policy is identical in config, canonicals and sitemap.
- [ ] **IA-03** Each primary keyword is used on exactly one page. Grep all titles and H1s to confirm no two pages compete for the same keyword.
- [ ] **IA-04** The main page covers the with-text, with-logo, download, online and free variants as H2/H3/FAQ content, written naturally.
- [ ] **IA-05** Pillar and cluster pages link both ways. The pillar links to every live cluster page; each cluster page links back to the pillar with descriptive anchor text.
- [ ] **IA-06** Every page has 2 to 5 contextual internal links with descriptive anchors (no "click here").
- [ ] **IA-07** Breadcrumbs on every page below Home, in the UI and as `BreadcrumbList` JSON-LD.
- [ ] **IA-08** Header nav: Home, Bulk QR Code Generator, Guides. Footer: all tool pages, About, Privacy, Contact.
- [ ] **IA-09** A "related tools / related guides" block is on every tool page.
- [ ] **IA-10** No orphan pages: every indexable page is reachable from Home within 3 clicks and listed in the sitemap.
- [ ] **IA-11** Keywords marked "Skip" or "Ignore" in Appendix A have no page of their own.
- [ ] **IA-12** One canonical host (www or non-www). http redirects to https, and the other host redirects permanently (301 or 308, never 302/307).

---

### 10.5 §4 Product requirements

**FR-1 Input**
- [ ] **FR1-a** Paste box: one item per line; handles `\n` and `\r\n`.
- [ ] **FR1-b** CSV upload by file picker and drag-and-drop; handles quoted fields, commas inside quotes, UTF-8 BOM, and non-English characters.
- [ ] **FR1-c** XLSX upload reads the first sheet by default (sheet picker if multiple).
- [ ] **FR1-d** Other file types are rejected with a clear message; an oversized file shows a friendly error, not a crash.

**FR-2 Column mapping**
- [ ] **FR2-a** "First row is a header" toggle.
- [ ] **FR2-b** The user can choose the content column, and optionally a column for file names.

**FR-3 Preview and cleaning**
- [ ] **FR3-a** Preview grid of the first N codes plus the total count.
- [ ] **FR3-b** Whitespace trimmed; empty rows skipped; optional de-duplicate that reports how many were removed.
- [ ] **FR3-c** Per-row errors (for example content too long for a QR code) that show the row number.

**FR-4 Options**
- [ ] **FR4-a** Size in px with sensible min/max; margin (quiet zone) with a safe default.
- [ ] **FR4-b** Error correction L/M/Q/H.
- [ ] **FR4-c** Foreground and background colours; defaults to dark on light; a warning appears when contrast is low or inverted (scan risk).

**FR-5 Output**
- [ ] **FR5-a** PNG output; single-code download; Download all as ZIP.
- [ ] **FR5-b** File names are sanitised (illegal characters, length) and duplicates get a numeric suffix.

**FR-6 Responsiveness**
- [ ] **FR6-a** Generation runs in a Web Worker or in async chunks; the UI never freezes at 1,000+ codes (test it).
- [ ] **FR6-b** Progress indicator and a working Cancel button.

**FR-7 Privacy**
- [ ] **FR7-a** Browser network tab shows no request carrying user data during generation.
- [ ] **FR7-b** No analytics event contains user content.
- [ ] **FR7-c** A visible privacy note sits near the tool.

**FR-8 / FR-9 / FR-10**
- [ ] **FR8** Soft batch cap set from real testing; a friendly message appears above it; no signup at any size.
- [ ] **FR9-a** Sample CSV and sample XLSX are downloadable.
- [ ] **FR9-b** A "try an example" button fills the tool.
- [ ] **FR10-a** Works at 360 px width with no horizontal scroll; tap targets are comfortably large.
- [ ] **FR10-b** Fully keyboard operable with visible focus states; every control has a label; progress and errors are announced (`aria-live`).
- [ ] **FR10-c** WCAG 2.2 AA spot check passes (contrast, focus, labels).

**Correctness test (required)**
- [ ] **FR-T1** Generate a test batch of at least 20 codes across different error-correction levels, sizes and colours. Scan every one (phone camera or a decoder library). All decode to the exact input text.
- [ ] **FR-T2** Edge cases decode correctly: long URL, non-English text, leading zeros (for example `00123`), emoji, and a line with commas.

**P1 and Later features**
- [ ] **FR-P1** SVG, centre logo, text caption, label-sheet PDF, other content types, Sheets paste and remembered settings are either absent or clearly marked as not built. No half-working UI.

**Non-functional**
- [ ] **NFR-01** Mobile Lighthouse and PageSpeed Insights: LCP ≤ 2.5 s, CLS ≤ 0.1; a manual INP check while generating shows ≤ 200 ms. Scores recorded.
- [ ] **NFR-02** Initial JavaScript size measured and recorded; QR, ZIP and XLSX libraries are not in the initial bundle.
- [ ] **NFR-03** No third-party scripts load above the fold.
- [ ] **NFR-04** Footer states that "QR Code" is a registered trademark of Denso Wave Incorporated, with no wording that implies affiliation.
- [ ] **NFR-05** Tested in current Chrome, Firefox, Safari (macOS and iOS) and Edge.

---

### 10.6 §5 SEO requirements

**5.1 Keyword selection**
- [ ] **SEO-01** Each page's primary keyword matches the searcher's intent (a tool page has a working tool above the fold).
- [ ] **SEO-02** No page targets a head term we cannot compete for (for example the generic "qr code generator").
- [ ] **SEO-03** Chosen keywords come from the keyword table, with intent notes in `docs/`.

**5.2 On-page** (verified per page in §10.9)
- [ ] **SEO-04** Every page passes the template checklist T-01 to T-24.

**5.3 Content**
- [ ] **SEO-05** Information-gain assets exist: sample templates, a print-size and scanning guide (with your own test results documented, or clearly marked "to produce"), and a visible FAQ built from real questions.
- [ ] **SEO-06** Visuals present: a short GIF/video or annotated screenshots of the flow.
- [ ] **SEO-07** About, Contact and Privacy pages exist; each content page shows a "last updated" date.
- [ ] **SEO-08** Content is chunked into short sections that can be quoted on their own.

**5.4 Technical**
- [ ] **SEO-09** Google Search Console (Domain property) and Bing Webmaster Tools are verified; sitemap submitted to both.
- [ ] **SEO-10** No live page is `noindex` or blocked by robots (check meta tags, `X-Robots-Tag` headers and robots.txt).
- [ ] **SEO-11** HTTPS everywhere; permanent redirects only; no redirect chains longer than one hop.
- [ ] **SEO-12** Core Web Vitals pass on mobile (see NFR-01); re-check after launch in Search Console.
- [ ] **SEO-13** All structured data validates in the Rich Results Test and a schema validator.
- [ ] **SEO-14** Site crawl shows zero broken internal links and zero 4xx/5xx on indexable pages.

**5.5 Link building** (post-launch)
- [ ] **SEO-15** A tracking sheet exists with competitor-link targets, directories, outreach status and referring-domain count (target: first 10 in about 3 months).
- [ ] **SEO-16** If the generator core is open-sourced, the GitHub README links back to the tool.
- [ ] **SEO-17** No paid links, link networks or spammy forum posting.

**5.6 AI search**
- [ ] **SEO-18** `robots.txt` does not block AI retrieval crawlers (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot).
- [ ] **SEO-19** The main page has answer-first sections: a plain definition, a short numbered "how to make QR codes in bulk" list, an options table and a FAQ.
- [ ] **SEO-20** Create `docs/ai-visibility.md` (it does not exist yet) with 5 to 10 monthly prompts (for example "best free bulk QR code generator") and a log template.

**5.7 International**
- [ ] **SEO-21** Domain is a `.com`; no geo-targeting; `<html lang="en">`.
- [ ] **SEO-22** No `hreflang` tags unless translated pages exist. If they do: reciprocal tags, a self-reference and `x-default`.

**5.8 Measurement**
- [ ] **SEO-23** Analytics installed (cookieless, or with consent if it uses cookies).
- [ ] **SEO-24** Events tracked: generate click, ZIP download, sample download. No user content in any event.
- [ ] **SEO-25** Rank tracker has 5 to 10 target keywords; a monthly review template exists (impressions, position, CWV, engagement, referring domains).

---

### 10.7 §6 Next.js implementation

- [ ] **NJ-01** `app/layout.tsx` uses `next/font` with `display: "swap"`, sets `metadataBase` from the env var, a title template and `<html lang="en">`.
- [ ] **NJ-02** Each page exports `metadata` or `generateMetadata`: title (using `title.absolute` where the template would make it too long), description, `alternates.canonical`, Open Graph and Twitter fields.
- [ ] **NJ-03** `BulkQrTool` is a client component (`'use client'`), loaded with `next/dynamic`, with a placeholder that reserves its height (no layout shift).
- [ ] **NJ-04** QR, ZIP and XLSX libraries load with dynamic `import()` on first use, not at page load.
- [ ] **NJ-05** The Web Worker is bundled correctly in production (test the production build, not just dev).
- [ ] **NJ-06** The `JsonLd` component escapes `<`; each tool page has `WebApplication` and `BreadcrumbList`; FAQ markup appears only if it matches visible content.
- [ ] **NJ-07** `app/sitemap.ts` lists every indexable page with absolute URLs and excludes `noindex` pages. `lastModified` reflects the real last content change, not "now" for every page on each build.
- [ ] **NJ-08** `app/robots.ts` allows all, points to the absolute sitemap URL, and has no Disallow for AI retrieval bots.
- [ ] **NJ-09** Images use `next/image` with width and height; below-the-fold images are lazy; critical content is never text baked into an image.
- [ ] **NJ-10** Any third-party script uses `next/script` with a lazy strategy; none block rendering.
- [ ] **NJ-11** MDX is configured; `Faq`, `HowItWorks`, `RelatedLinks` and `Breadcrumbs` components are reused across pages.
- [ ] **NJ-12** Open Graph images exist (1200×630) for the home page and main tool page.
- [ ] **NJ-13** UI strings are kept in one place or easy to extract (prepares for translation later).
- [ ] **NJ-14** Production build served locally (`npm run start`): view-source of every content page shows the full text, H1, title and JSON-LD (not client-rendered).
- [ ] **NJ-15** Rendering decision (§6.1a) followed: every content `page.tsx` is a Server Component (no `'use client'` at the top of page files).
- [ ] **NJ-16** Build output marks all content routes as static. None use `force-dynamic`, `cookies()`, `headers()` or `searchParams`.
- [ ] **NJ-17** With JavaScript disabled (or via `curl`), each content page still shows its text, H1, links, FAQ, title, meta description, canonical and JSON-LD.
- [ ] **NJ-18** No `ssr: false` on any component that holds SEO content.
- [ ] **NJ-19** Any `noindex` is set in the server HTML or headers, never by client JavaScript.
- [ ] **NJ-20** Search Console URL Inspection (live test) on the home page and main tool page shows the same content in the crawled HTML and the rendered view. Screenshots saved in `docs/`.
- [ ] **NJ-21** Internal links are real `<a href>` elements (via `next/link`), not buttons or click handlers.
- [ ] **NJ-22** The production build logs no hydration errors or warnings in the browser console.

---

### 10.8 §7 Pillar page structure (`/bulk-qr-code-generator`)

Verify these sections exist in this order:

- [ ] **PIL-01** H1 plus a one-sentence value proposition containing the main keyword.
- [ ] **PIL-02** The tool (paste / upload / options / preview / ZIP download), visible without scrolling on mobile and desktop.
- [ ] **PIL-03** "How it works": 3 short steps.
- [ ] **PIL-04** Options: sizes, error correction, colours, plus (if built) logo, captions and formats.
- [ ] **PIL-05** From Excel, CSV and Google Sheets, with a link to the Excel cluster page (once it is live).
- [ ] **PIL-06** Use cases: events and tickets, inventory and asset tags, packaging, labels, classrooms, menus.
- [ ] **PIL-07** Privacy section: runs in the browser, nothing uploaded.
- [ ] **PIL-08** Free vs paid bulk QR tools: neutral, factual comparison table (facts verified against RES-06).
- [ ] **PIL-09** Print and scanning tips (ideally from your own tests).
- [ ] **PIL-10** Visible FAQ including: "Do I need to download software?", "Can I make QR codes in bulk from Excel?", "Is there a limit?", "Is my data uploaded?".
- [ ] **PIL-11** Related tools and guides block.
- [ ] **PIL-12** Footer with the trademark note, Privacy, About and Contact.
- [ ] **PIL-13** The page meets the §7 "definition of done".

---

### 10.9 Page-by-page build checklists

**How to use:** for each page below, run the full template (T-01 to T-24) with that page's values, then the page-specific checks. Replace the bracketed placeholders when you add new pages: `[PAGE]`, `/[slug]`, `[PRIMARY KEYWORD]`, `[SUPPORTING KEYWORDS]`.

#### Template (run for every page)

- [ ] **T-01** Route file `app/[slug]/page.tsx` exists and the URL returns HTTP 200; `curl` shows the page content in the server HTML.
- [ ] **T-02** URL is exactly `/[slug]`; the canonical is absolute (`https://<domain>/[slug]`) and self-referencing.
- [ ] **T-03** `<title>` equals the spec, about 60 characters or fewer, with `[PRIMARY KEYWORD]` at the front where it reads naturally; unique across the site.
- [ ] **T-04** Meta description equals the spec, 140 to 160 characters, contains `[PRIMARY KEYWORD]`, unique, reads like a human pitch.
- [ ] **T-05** Exactly one `<h1>`; it contains `[PRIMARY KEYWORD]` and matches the spec.
- [ ] **T-06** `[PRIMARY KEYWORD]` appears in the first 150 words of visible text.
- [ ] **T-07** Each of `[SUPPORTING KEYWORDS]` appears naturally at least once (H2/H3, body, FAQ or image alt) and none is repeated mechanically. Read the page aloud to check.
- [ ] **T-08** Heading hierarchy is logical (no skipped levels); headings work as a table of contents; long pages have a ToC.
- [ ] **T-09** Sections appear in the order specified for this page.
- [ ] **T-10** If the page has the tool, it is above the fold; the content below it is crawlable HTML.
- [ ] **T-11** 2 to 5 internal links with descriptive anchors (including the pillar/cluster links required below); breadcrumbs present.
- [ ] **T-12** At least one authoritative external link where it genuinely helps the reader.
- [ ] **T-13** Images have descriptive file names, alt text, width/height, use `next/image`, and lazy-load below the fold.
- [ ] **T-14** Structured data types match the page spec, are valid JSON-LD and match the visible content.
- [ ] **T-15** Open Graph and Twitter tags present; OG image is 1200×630.
- [ ] **T-16** Page is in `sitemap.xml`, not blocked by robots, not `noindex`, and has no redirect chain.
- [ ] **T-17** Visible FAQ (if specified): questions come from People Also Ask or forums; answers are 1 to 3 sentences.
- [ ] **T-18** The page's information-gain element (listed below) is present and genuinely useful.
- [ ] **T-19** At 360 px width: no horizontal scroll, text readable without zoom, tap targets comfortably large.
- [ ] **T-20** Lighthouse mobile: LCP ≤ 2.5 s, CLS ≤ 0.1; manual INP check ≤ 200 ms. Scores recorded.
- [ ] **T-21** Lighthouse accessibility ≥ 90; fully keyboard operable; all controls labelled.
- [ ] **T-22** Footer with trademark attribution and a link to Privacy.
- [ ] **T-23** Content is unique to this page (own intro, examples and FAQ), not a keyword-swapped copy of another page.
- [ ] **T-24** After launch: URL Inspection in Search Console shows "indexed" and indexing was requested.

#### Page 1: Home (`/`)

- **Primary keyword:** none (brand and tool discovery). **Supporting:** "bulk qr code generator" (as the link anchor to the main tool).
- **Title:** `QR Stud – Free Online Tools, No Signup`
- **H1:** Free online tools that run in your browser
- **Meta description:** `Free, fast online tools that run in your browser. Start with the bulk QR code generator: no signup, and your data never leaves your device.`
- **Schema:** `WebSite` (and `Organization` if you have a brand).
- [ ] **HOME-01** A featured card for the bulk QR tool links to `/bulk-qr-code-generator` with the anchor text "bulk QR code generator".
- [ ] **HOME-02** Tool grid lists live tools only (no dead links or "coming soon" cards that 404).
- [ ] **HOME-03** One short privacy/benefits blurb; no keyword stuffing.
- [ ] **HOME-04** Information gain: short "how we handle your data" statement.

#### Page 2: Pillar tool page (`/bulk-qr-code-generator`)

- **Primary keyword:** "bulk qr code generator"
- **Supporting keywords:** qr code bulk generator, qr code generator bulk, qr bulk code generator, qr code generator in bulk, qr code generator bulk create, free bulk qr code generator, bulk qr code generator free, qr code generator bulk free, qr code bulk generator free, online bulk qr code generator, bulk qr code generator online, bulk qr code generator free online, bulk qr code generator online free, with text, with logo, with logo free, download
- **Title:** `Free Bulk QR Code Generator – Unlimited, No Signup` (see SCO-05 before keeping "Unlimited")
- **H1:** Free Bulk QR Code Generator
- **Meta description:** `Generate hundreds of QR codes at once from a list, CSV or Excel file. Free, no signup, and it runs in your browser so your data stays private.`
- **Schema:** `WebApplication` + `BreadcrumbList` (FAQ markup optional).
- [ ] **PIL-P1** Sections match §10.8 (PIL-01 to PIL-13).
- [ ] **PIL-P2** The words "free bulk qr code generator" appear in the title and H1 (the KD 9 variant is the title target).
- [ ] **PIL-P3** "Online" variants appear naturally in the body or FAQ; the with-text, with-logo and download variants each have their own short H2/H3 or FAQ entry.
- [ ] **PIL-P4** Links to the Excel cluster page (once live) and back-links from it.
- [ ] **PIL-P5** Information gain: sample CSV/XLSX templates and print-size tips.

#### Page 3: Excel / CSV / Sheets cluster page (`/bulk-qr-code-generator-from-excel`) (Phase 2)

- **Primary keyword:** "bulk qr code generator from excel"
- **Supporting keywords:** bulk qr code generator excel, bulk qr code generator in excel, free bulk qr code generator excel, bulk qr code generator in google sheets (own page only if its SERP differs)
- **Title:** `Bulk QR Code Generator from Excel & CSV – Free Online`
- **H1:** Bulk QR Code Generator from Excel
- **Meta description:** `Turn an Excel or CSV list into hundreds of QR codes in one go. Free, no signup, and it runs in your browser so your data stays private.`
- **Schema:** `WebApplication` + `BreadcrumbList`.
- [ ] **XL-01** Section order: intro, the tool (focused on file upload), step-by-step (prepare the sheet, save as CSV/XLSX, upload, map columns, download), Google Sheets section (export as CSV or paste), common mistakes, sample template downloads, FAQ, link to the pillar.
- [ ] **XL-02** Covers the real pitfall that Excel strips leading zeros and breaks long numbers; shows how to avoid it (format cells as text).
- [ ] **XL-03** Sample Excel and CSV templates download and work in the tool.
- [ ] **XL-04** Links to `/bulk-qr-code-generator` with a descriptive anchor.
- [ ] **XL-05** Content is clearly different from the pillar page (see T-23).

#### Page 4: Barcode page (`/bulk-barcode-and-qr-code-generator`) (Phase 3, only if barcodes are built)

- **Primary keyword:** "bulk qr code barcode generator" (confirm the SERP differs from the pillar first, per RES-07)
- **Title:** `Bulk Barcode & QR Code Generator – Free, No Signup`
- **H1:** Bulk QR Code and Barcode Generator
- **Meta description:** `Create QR codes and barcodes in bulk from a list or spreadsheet. Free, no signup, and everything runs in your browser.`
- **Schema:** `WebApplication` + `BreadcrumbList`.
- [ ] **BAR-01** Every barcode format named on the page is actually supported and scans (test each).
- [ ] **BAR-02** Do not build this page if barcode generation is not implemented.

#### Page 5: vCard page (`/bulk-vcard-qr-code-generator`) (Phase 3, optional)

- **Primary keyword:** "bulk vcard qr code generator"
- **Title:** `Bulk vCard QR Code Generator – Free Contact QR Codes`
- **H1:** Bulk vCard QR Code Generator
- **Meta description:** `Make a QR code for every contact from a spreadsheet. Free, no signup, and your contact data never leaves your browser.`
- **Schema:** `WebApplication` + `BreadcrumbList`.
- [ ] **VC-01** The tool maps CSV columns (name, phone, email, organisation) to a vCard.
- [ ] **VC-02** Scanned on both iOS and Android, a code adds the contact correctly.

#### Page 6: Comparison page (`/best-bulk-qr-code-generators`) (Phase 3)

- **Primary keyword:** "best bulk qr code generator"
- **Title:** `Best Bulk QR Code Generators Compared (Free vs Paid)`
- **H1:** Best Bulk QR Code Generators Compared
- [ ] **CMP-01** Every claim about a competitor was verified by testing, with the date shown ("last updated").
- [ ] **CMP-02** Your own tool is included fairly and clearly disclosed as yours.
- [ ] **CMP-03** Comparison table covers limits, signup, privacy, formats and price.
- [ ] **CMP-04** Competitor names and trademarks are used factually, with no implied endorsement.

#### Page 7: Guides template (`/guides/[slug]`) (Phase 2 to 3)

- **Primary keyword:** `[GUIDE KEYWORD]` (must come from RES-08 research, not guessed)
- **Schema:** `Article` (author, `datePublished`, `dateModified`) + `BreadcrumbList`.
- [ ] **GD-01** Answer-first intro (the answer in the first 2 to 3 sentences), then a ToC.
- [ ] **GD-02** Numbered steps and at least one original visual or screenshot.
- [ ] **GD-03** Links to the tool page with a descriptive anchor and to related guides.
- [ ] **GD-04** Information gain: something the current top results lack (own test, template, or data).

#### Page 8: Trust pages (About, Contact, Privacy)

- [ ] **TRU-01** About names a real person or company and explains why the tool exists.
- [ ] **TRU-02** Contact has a working email or form.
- [ ] **TRU-03** Privacy states exactly what is and isn't collected (no uploaded data), what analytics is used and whether cookies are set.
- [ ] **TRU-04** All three are linked from the footer on every page.

---

### 10.10 Domain and deployment (Cloudflare DNS + Vercel)

Source for the proxy point: Vercel's KB guide on using a domain with A records (https://vercel.com/kb/guide/use-domain-vercel-a-records). A proxied Cloudflare record (orange cloud) blocks Vercel's domain verification and SSL certificate challenge, so keep the records DNS-only.

**Vercel**
- [ ] **DEP-01** Project is connected to the Git repo; production deploys from `main`.
- [ ] **DEP-02** Env var `NEXT_PUBLIC_SITE_URL` is set for Production (and Preview if used) to `https://qrstud.com`.
- [ ] **DEP-03** Both the apex (`qrstud.com`) and `www.qrstud.com` are added under Project → Settings → Domains.
- [ ] **DEP-04** `qrstud.com` is the primary domain and `www.qrstud.com` redirects to it with a permanent redirect (301 or 308).
- [ ] **DEP-05** Both domains show **Valid Configuration** in Vercel.

**Cloudflare DNS**
- [ ] **DEP-06** Apex record points to Vercel and `www` points to Vercel, using the **exact values Vercel shows for this project** (do not copy values from old blog posts; Vercel's targets can be project-specific).
- [ ] **DEP-07** Both records are **DNS only (grey cloud)**, not proxied (orange cloud).
- [ ] **DEP-08** Old or conflicting records for `@` and `www` (parking pages, old A/AAAA/CNAME) are deleted.
- [ ] **DEP-09** If any CAA records exist, they allow `letsencrypt.org`; if none exist, leave it that way.
- [ ] **DEP-10** Email records (MX, SPF, DKIM, DMARC), if any, were left untouched.
- [ ] **DEP-11** With DNS-only records, Cloudflare's other proxy features (SSL mode, caching, WAF, Rocket Loader, minification, Email Obfuscation) do not touch the site. Leave them alone; do not "optimise" them.
- [ ] **DEP-12** `dig +short qrstud.com` returns Vercel's address, not a Cloudflare address. Cloudflare addresses mean the record is still proxied.

**If you ever turn the proxy on later (not recommended for launch)**
- [ ] **DEP-13** Cloudflare SSL/TLS mode is **Full (strict)**, never Flexible (Flexible commonly causes `ERR_TOO_MANY_REDIRECTS` with Vercel).
- [ ] **DEP-14** Rocket Loader, email obfuscation and any HTML-rewriting features are off (they can break a Next.js app).
- [ ] **DEP-15** Cache rules do not cache HTML in a way that serves stale SEO tags; re-run T-01 to T-16 on key pages afterwards.

**HTTPS and redirects**
- [ ] **DEP-16** `curl -sI http://qrstud.com` redirects to https in one hop; `curl -sI https://www.qrstud.com` (or the non-primary host) redirects to the primary in one hop.
- [ ] **DEP-17** Valid certificate on both hosts (no browser warnings); HTTPS is served on the first request.
- [ ] **DEP-18** The `*.vercel.app` URL either redirects to the custom domain or has canonical tags pointing to it; preview deployments are not indexable.

**Search Console**
- [ ] **DEP-19** The Search Console **Domain property** is verified with a DNS TXT record added in Cloudflare (TXT records stay DNS-only by nature).
- [ ] **DEP-20** The sitemap is submitted and shows "Success".

---

### 10.11 §8 Roadmap phase gates

**Phase 0 (validate)**
- [ ] **PH0-01** All RES-01 to RES-10 are done or marked `NEEDS HUMAN`.
- [ ] **PH0-02** Brand chosen; `qrstud.com` is active in Cloudflare.

**Phase 1 (MVP)**
- [ ] **PH1-01** Home, pillar page, About, Privacy and Contact are live and pass T-01 to T-24.
- [ ] **PH1-02** All of §10.1, §10.5 (FR-1 to FR-10 and tests), §10.7 and §10.10 pass.
- [ ] **PH1-03** Search Console and Bing verified; sitemap submitted; indexing requested for Home and the pillar page.
- [ ] **PH1-04** Baseline Core Web Vitals recorded.

**Phase 2 (cluster)**
- [ ] **PH2-01** Excel/CSV/Sheets page live and passing; internal links both ways with the pillar.
- [ ] **PH2-02** Sample templates published; FAQ expanded; 2 to 3 guides live (keywords from research).
- [ ] **PH2-03** First outreach done and logged (SEO-15).

**Phase 3 (expand)**
- [ ] **PH3-01** Barcode, vCard and comparison pages built only where their conditions (BAR-01, VC-01, CMP-01) are met.
- [ ] **PH3-02** Translations added only after per-language volume checks; hreflang is correct (SEO-22).
- [ ] **PH3-03** Monthly AI-visibility check and Search Console review are running.

---

### 10.12 §9 Risk mitigations (verify they are actually in place)

- [ ] **RSK-01** SERPs checked in the top countries by volume (about 80% of the volume) before committing (RES-04).
- [ ] **RSK-02** No traffic or revenue forecasts in the repo or docs based on headline volume.
- [ ] **RSK-03** Competitor link data compared per page (RES-05).
- [ ] **RSK-04** Large-batch protection is in place and tested (FR6, FR8).
- [ ] **RSK-05** Monetization decision recorded (even if "none for now"); no ads or third-party scripts above the fold without reserved space.
- [ ] **RSK-06** Trademark attribution present (NFR-04).
- [ ] **RSK-07** Privacy page and analytics choice are consistent with the "nothing uploaded" promise (TRU-03, SEO-23). This is not legal advice; a human should confirm consent requirements for UK/EU visitors.
- [ ] **RSK-08** Monthly review scheduled (SEO-25).

---

### 10.13 Final report format

Return one table covering every item above:

| ID | Status (`PASS` / `FAIL` / `PARTIAL` / `NEEDS HUMAN` / `N/A`) | Evidence (path, URL or command output) | Fix or note |
|---|---|---|---|

Then add:
1. Counts per status.
2. The top blockers, in priority order, with the exact fix for each.
3. A launch recommendation: **GO** only if every P0 item passes and nothing in §10.10 (domain and deployment) or §10.5 (FR-T1, FR-T2 correctness tests) fails.
4. Anything you could not verify and why.

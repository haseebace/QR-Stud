# QR Stud SERP research notes

**Status:** Partial source notes; country-by-country SERP capture is still required.
**Last reviewed:** 9 October 2026
**Keyword:** `bulk qr code generator`

## Existing source observations

These observations come from the research summarized in `docs/prd.md` and the supplied Search Atlas material. They are not a fresh live SERP crawl.

| Scope | Observed result types | Working implication |
|---|---|---|
| Worldwide snapshot | GitHub repository, two Stack Overflow results, two Microsoft Store listings, Google Play, Instagram reel, and one web tool (`supertoolsonline.com`, reported around #4) | The snapshot suggests a format gap for a focused web tool, but the ranking URLs and positions must be re-captured before making a launch claim. |
| UK snapshot | QRExplore reported at #1 | A functioning web tool competes for the UK intent; QRExplore, BulkQR, and SuperToolsonline are the initial comparison set. |

## Country coverage gap

The supplied CSV has a blank `country_code` for all 34 rows, so it cannot establish the country mix. The PRD's Search Atlas summary reports India as the largest source and also names the US, UK, Canada, Germany, and Australia, but it does not include a complete country list covering 80% of the total.

The next live research pass must record, for each selected country:

1. The top 10 result URLs for the head keyword.
2. Result type for each URL: tool, app listing, repository, Q&A, video, or other.
3. Whether the result overlaps with the free, online, Excel, CSV, and Sheets variants.
4. Date, device, location, language, and SEO tool used.

## Do not infer from this note

- No current ranking, click-through estimate, backlink count, domain rating, or competitor feature claim is verified here.
- The worldwide snapshot is not sufficient evidence for RES-04; use it only as a research starting point.
- The UK QRExplore observation is not a current ranking guarantee.

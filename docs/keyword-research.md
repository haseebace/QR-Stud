# QR Stud keyword research notes

**Source:** `docs/keywords.csv` (canonical copy of `docs/Keywords-qr-stud.csv`)
**Imported rows:** 34 keyword rows
**Source dates:** 15 April 2025 to 7 October 2026
**Last reviewed:** 9 October 2026

## Data-quality summary

- The file contains 34 rows and an `sv` value for every row. The raw sum is **195,220**, but this must not be treated as addressable demand because repeated volumes represent grouped search buckets.
- Only **31 rows** include a non-empty 12-month `hist_sv` series. Three rows (`suitable`, `type`, and `bulk qr code generator 128`) have no history.
- Only **4 rows** have a difficulty value: `qr code generator bulk` (32), `free bulk qr code generator` (9), `bulk qr code generator excel` (52), and `bulk qr code generator 128` (28).
- Only **2 rows** have an explicit `search_intent` value in the source export. Intent below is therefore a working classification based on the query wording, not a replacement for a SERP review.
- `country_code` is blank for every row. This file cannot provide country-level demand or a worldwide country breakdown.

## De-duplicated volume buckets

The source has repeated `sv` values. Treat identical values as buckets only where the source export indicates the same keyword group; do not add variants mechanically.

| Working bucket | Representative queries | Source `sv` | Interpretation |
|---|---|---:|---|
| Head bulk-generator group | `qr code bulk generator`, `qr code generator bulk` | 90,500 | One large head bucket; the two rows share the same history and should not be added together. |
| Free bulk group | `bulk qr code generator free`, `free bulk qr code generator` | 5,400 | Free modifier cluster; use the lower-difficulty row as the initial opportunity signal, not as proof of ranking difficulty. |
| Word-order variant | `qr bulk code generator` | 1,300 | Related wording; keep on the main pillar until SERP overlap says otherwise. |
| Barcode | `bulk qr code barcode generator` | 390 | Separate product intent; the current route is informational/planned because barcode generation is not implemented. |
| Excel/CSV/Sheets | `bulk qr code generator from excel`, `bulk qr code generator excel`, `bulk qr code generator in google sheets` | 320 / 210 / 70 | Spreadsheet cluster; Excel/CSV is implemented, direct Google Sheets integration is not. |
| Remaining long-tail | logo, text, online, download, software, vCard, print/desktop/noise variants | 0–170 each | Backlog/supporting copy candidates; validate with SERPs before creating more pages. |

The two largest histories rise from 74,000 to 135,000 over the 12 observed points. The free pair rises from 2,400 to 6,600. Those are source-history observations, not a forecast.

## Working page map

| Page | Primary target | Supporting terms from the file | Current decision |
|---|---|---|---|
| `/bulk-qr-code-generator` | `bulk qr code generator` | head variants, free, online, in bulk, with text, with logo | One pillar page; variants remain on one page pending SERP-overlap review. |
| `/bulk-qr-code-generator-from-excel` | `bulk qr code generator from excel` | Excel, free Excel, Google Sheets, CSV-to-be-added | Keep Excel/CSV together; direct Sheets terms need separate SERP validation before a page. |
| `/bulk-barcode-and-qr-code-generator` | `bulk qr code barcode generator` | `bulk qr code generator 128` | Later page; barcode encoding is not implemented. |
| `/bulk-vcard-qr-code-generator` | `bulk vcard qr code generator` | vCard | Current feature is a single-contact workflow, so the “bulk” target is not yet satisfied. |
| `/best-bulk-qr-code-generators` | `best bulk qr code generator` | comparison intent | Keep as a neutral framework until competitor testing and backlink research are completed. |

## Research gaps and next inputs

1. Pull KD for all keywords assigned to P0/P1 pages from the same SEO source and write it back to `docs/keywords.csv` with the source date.
2. Capture country volumes and country SERPs for the head group until roughly 80% of demand is covered. The current CSV has no country values.
3. Run pairwise SERP overlap for head/free/online/Excel/Sheets/barcode terms before splitting pages.
4. Add missing query families: `csv to qr code`, `excel to qr code`, `qr code generator from csv`, Google Sheets variants, barcode variants, and guide topics.
5. Use a backlink tool and competitor-tool sessions for QRExplore, BulkQR, and SuperToolsonline. No backlink or live competitor measurements are claimed in this file.

## Volume conflict log

The PRD records a conflict between the 90.5K grouped head bucket, lower Search Atlas variation values of 1K and 880 for word-order variants, and an estimate of roughly 60 clicks for position 1. This file preserves the conflict rather than choosing one number. After launch, resolve it with Search Console query/impression/click data for the canonical pillar page, segmented by country and query variant.

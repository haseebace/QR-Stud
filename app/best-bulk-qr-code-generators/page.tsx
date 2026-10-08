import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight, Check, Minus, ShieldCheck } from "lucide-react";
import { ArticlePage, GuideCallout } from "@/components/content/editorial-page";

export const metadata: Metadata = pageMetadata(
  "/best-bulk-qr-code-generators",
  "Best Bulk QR Code Generators – What to Compare",
  "A factual comparison framework for bulk QR code workflows: local processing, file naming, output, limits, and support.",
);

const rows = [
  ["Create a new code from a list", "Yes", "Usually", "Yes"],
  ["CSV or XLSX mapping", "Yes", "Varies", "Varies"],
  ["Named PNG ZIP export", "Yes", "Often", "Often"],
  ["Account required", "No", "Varies", "Varies"],
  ["Local browser processing", "Yes", "Check policy", "Check policy"],
  ["Analytics or destination editing", "No", "May be included", "May be included"],
];

export default function ComparisonPage() {
  return <ArticlePage eyebrow="A FACTUAL FRAMEWORK" title="Best bulk QR code generators: what to compare" current="Tool comparison" description="The best tool depends on whether you need a quick static export, spreadsheet mapping, print controls, analytics, or destination editing. Compare the workflow before you compare the brand."
    sections={[
      { id: "quick-pick", title: "A quick way to choose", children: <><GuideCallout icon={ShieldCheck}>Choose a local static workflow when you need a batch of image files and do not need scan analytics or editable destinations. Review storage and upload policies before placing sensitive content into any hosted service.</GuideCallout><div className="grid gap-4 sm:grid-cols-3"><div className="rounded-3xl bg-(--surface-primary) p-6"><p className="text-xs font-bold text-(--action-primary)">STATIC EXPORT</p><h3 className="mt-2 text-[22px] font-bold">Need files now</h3><p className="mt-2 text-sm leading-6 text-(--text-secondary)">Choose PNG, names, options, and ZIP support.</p></div><div className="rounded-3xl bg-(--surface-primary) p-6"><p className="text-xs font-bold text-(--action-primary)">MANAGED CAMPAIGN</p><h3 className="mt-2 text-[22px] font-bold">Need analytics</h3><p className="mt-2 text-sm leading-6 text-(--text-secondary)">Look for a provider with clear destination and scan reporting terms.</p></div><div className="rounded-3xl bg-(--surface-primary) p-6"><p className="text-xs font-bold text-(--action-primary)">SPREADSHEET</p><h3 className="mt-2 text-[22px] font-bold">Need mapping</h3><p className="mt-2 text-sm leading-6 text-(--text-secondary)">Confirm worksheet, content-column, and filename-column support.</p></div></div></> },
      { id: "comparison-table", title: "Compare the job, not just the logo", children: <div className="overflow-x-auto rounded-3xl outline outline-1 -outline-offset-1 outline-(--border-subtle) bg-(--surface-default)"><table className="w-full min-w-[680px] border-collapse text-left text-sm leading-6"><caption className="sr-only">Comparison of a local static workflow, hosted QR tools, and dynamic QR services</caption><thead className="bg-(--surface-primary)"><tr><th scope="col" className="p-4 font-bold">What matters</th><th scope="col" className="p-4 font-bold">This static workflow</th><th scope="col" className="p-4 font-bold">Hosted bulk tools</th><th scope="col" className="p-4 font-bold">Dynamic QR services</th></tr></thead><tbody>{rows.map(([label, local, hosted, dynamic]) => <tr key={label} className="border-t border-(--border-subtle)"><th scope="row" className="p-4 font-bold">{label}</th><td className="p-4 text-(--text-secondary)">{local === "Yes" ? <span className="flex items-center gap-2"><Check className="size-4 text-(--action-primary)" aria-hidden="true" />Yes</span> : local}</td><td className="p-4 text-(--text-secondary)">{hosted}</td><td className="p-4 text-(--text-secondary)">{dynamic}</td></tr>)}</tbody></table></div> },
      { id: "questions", title: "Questions to ask before you upload", children: <ul className="grid gap-3 sm:grid-cols-2"><li className="rounded-2xl outline outline-1 -outline-offset-1 outline-(--border-subtle) bg-(--surface-default) p-4"><Minus className="size-5 text-(--action-primary)" aria-hidden="true" /><p className="mt-2 font-bold">Does the service upload or store my input?</p></li><li className="rounded-2xl outline outline-1 -outline-offset-1 outline-(--border-subtle) bg-(--surface-default) p-4"><Minus className="size-5 text-(--action-primary)" aria-hidden="true" /><p className="mt-2 font-bold">How are duplicate or invalid rows handled?</p></li><li className="rounded-2xl outline outline-1 -outline-offset-1 outline-(--border-subtle) bg-(--surface-default) p-4"><Minus className="size-5 text-(--action-primary)" aria-hidden="true" /><p className="mt-2 font-bold">Can I name files from a spreadsheet column?</p></li><li className="rounded-2xl outline outline-1 -outline-offset-1 outline-(--border-subtle) bg-(--surface-default) p-4"><Minus className="size-5 text-(--action-primary)" aria-hidden="true" /><p className="mt-2 font-bold">Can I change a destination after printing?</p></li></ul> },
      { id: "try-workflow", title: "Try the local workflow", children: <><p className="text-base leading-6 text-(--text-secondary)">QR Studio’s current tools are for static QR image batches: no account, no email, and no dynamic destination layer. Verify the generated files before printing.</p><Link href="/bulk-qr-code-generator" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-(--action-primary) px-4 py-3 font-bold text-(--text-on-primary)">Open bulk QR generator<ArrowUpRight className="size-5" aria-hidden="true" /></Link></> },
    ]}
    related={[{ label: "Excel and CSV workflow", href: "/bulk-qr-code-generator-from-excel" }, { label: "Privacy scope", href: "/privacy" }]} />;
}

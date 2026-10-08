import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Contact, FileText, LockKeyhole, ScanLine } from "lucide-react";
import { VCardWorkspace } from "@/components/vcard/vcard-workspace";
import { Breadcrumbs, GuideCard } from "@/components/content/editorial-page";
import { ArtworkIcon } from "@/components/ui/artwork-icon";

export const metadata: Metadata = pageMetadata(
  "/bulk-vcard-qr-code-generator",
  "Bulk vCard QR Code Generator – QR Studio",
  "Create a local vCard QR code from contact fields and save a PNG with the working QR workflow.",
);
const border = "outline outline-1 -outline-offset-1 outline-(--border-subtle)";

export default function VCardPage() {
  return <main id="main-content" className="bg-(--surface-canvas) text-(--text-primary)">
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 py-8 lg:gap-12 lg:px-16 lg:py-12">
      <header className="flex flex-col gap-4">
        <Breadcrumbs current="vCard QR generator" />
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_80px] items-center gap-x-4 gap-y-2 sm:gap-x-6">
          <p className="text-xs leading-4 font-bold text-(--action-primary)">CONTACT QR WORKFLOW</p>
          <ArtworkIcon name="vcard" size={80} className="col-start-2 row-start-1 sm:row-end-3" />
          <h1 className="col-span-2 min-w-0 text-[32px] leading-10 font-bold sm:col-span-1 sm:col-start-1 sm:row-start-2 lg:text-[57px] lg:leading-16">Bulk vCard QR code generator</h1>
        </div>
        <p className="max-w-[720px] text-base leading-6 text-(--text-secondary)">Create a contact card locally, turn it into a QR code, and save a PNG for sharing. This preview supports one contact at a time; spreadsheet contact batches are planned.</p>
      </header>
      <div className="flex gap-3 rounded-2xl bg-(--surface-primary) p-4 text-(--action-primary) lg:items-center lg:p-6"><LockKeyhole className="size-6 shrink-0" aria-hidden="true"/><p className="text-base leading-6"><strong>Local by design.</strong> Contact fields stay in the page and are passed to the local QR renderer. Nothing is automatically uploaded or saved.</p></div><nav aria-label="vCard page links" className="flex flex-wrap gap-2"><a href="#workspace" className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)">Workspace</a><a href="#fields" className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)">Fields</a><a href="#questions" className="rounded-2xl bg-(--surface-default) px-4 py-3 text-sm font-bold text-(--action-primary) outline outline-1 -outline-offset-1 outline-(--border-subtle)">Questions</a></nav><div id="workspace"><VCardWorkspace /></div><section id="fields" className="flex flex-col gap-6"><h2 className="text-[32px] leading-10 font-bold">Map only what you need.</h2><div className="grid gap-4 lg:grid-cols-3"><GuideCard icon={Contact} title="Identity" description="First name, last name, and organization become standard vCard identity fields." href="#workspace" label="Edit contact"/><GuideCard icon={ScanLine} title="Reachability" description="Phone, email, and website fields are included only when you provide them." href="#workspace" label="Edit contact"/><GuideCard icon={FileText} title="Standards-based text" description="The local serializer escapes contact values before they become QR content." href="/privacy" label="Read privacy scope"/></div></section><section id="testing" className="grid gap-4 lg:grid-cols-2"><div className={`rounded-3xl ${border} bg-(--surface-default) p-6 lg:p-8`}><h2 className="text-[22px] font-bold">Test the contact</h2><p className="mt-3 text-base leading-6 text-(--text-secondary)">Scan the generated image with a phone that supports contact QR codes and confirm each field before sharing or printing.</p></div><div className={`rounded-3xl ${border} bg-(--surface-default) p-6 lg:p-8`}><h2 className="text-[22px] font-bold">Batch contacts later</h2><p className="mt-3 text-base leading-6 text-(--text-secondary)">CSV/XLSX contact mapping and label sheets are not enabled here. Use the <Link href="/bulk-qr-code-generator-from-excel" className="font-bold text-(--action-primary) underline">spreadsheet workflow</Link> for generic QR content today.</p></div></section><section id="questions" className={`rounded-3xl ${border} bg-(--surface-default) p-6 lg:p-8`}><h2 className="text-[32px] leading-10 font-bold">vCard questions</h2><div className="mt-6 grid gap-4 lg:grid-cols-2"><details className="border-b border-(--border-subtle) py-4"><summary className="font-bold">Is my contact saved?</summary><p className="pt-3 text-base leading-6 text-(--text-secondary)">No automatic persistence is used. Refreshing or closing the page can discard the current fields.</p></details><details className="border-b border-(--border-subtle) py-4"><summary className="font-bold">Can I upload a contact spreadsheet?</summary><p className="pt-3 text-base leading-6 text-(--text-secondary)">Not in this concept workflow. Spreadsheet contact mapping is a planned follow-up.</p></details></div></section>
    </div>
  </main>;
}

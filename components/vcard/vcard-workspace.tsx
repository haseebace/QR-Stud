"use client";

import { useMemo, useState } from "react";
import { BulkQrTool } from "@/components/tools/bulk-qr-tool";
import { serializeVCard, type VCardFields } from "@/lib/vcard/serialize";

const initial: VCardFields = { firstName: "Ada", lastName: "Lovelace", organization: "Analytical Engines", phone: "+44 20 0000 0000", email: "ada@example.com", website: "https://example.com" };
const fields: [keyof VCardFields, string][] = [["firstName", "First name"], ["lastName", "Last name"], ["organization", "Organization"], ["phone", "Phone"], ["email", "Email"], ["website", "Website"]];

export function VCardWorkspace() {
  const [values, setValues] = useState(initial);
  const card = useMemo(() => serializeVCard(values), [values]);
  const row = useMemo(() => [{ row: 1, name: `${values.firstName || "contact"}-${values.lastName || "qr"}`, content: card }], [card, values.firstName, values.lastName]);
  return <section aria-label="vCard QR workspace" className="rounded-3xl outline outline-1 -outline-offset-1 outline-(--border-subtle) bg-(--surface-default) p-4 lg:p-8">
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-4"><div><p className="text-xs font-bold text-(--action-primary)">01 / MAP YOUR CONTACT</p><h2 className="mt-2 text-[22px] leading-7 font-bold">Contact fields</h2></div><div className="grid gap-4 sm:grid-cols-2">{fields.map(([key, label]) => <label key={key} className="flex flex-col gap-2"><span className="font-bold">{label}</span><input value={values[key]} onChange={event => setValues(previous => ({ ...previous, [key]: event.target.value }))} className="min-h-12 rounded-2xl bg-(--surface-canvas) px-4 py-3 outline outline-1 -outline-offset-1 outline-(--border-subtle) focus-visible:outline-2 focus-visible:outline-(--action-primary)" /></label>)}</div><p className="text-sm leading-6 text-(--text-secondary)">The vCard text is created locally and passed to the existing QR image workflow. No contact data is uploaded or saved automatically.</p></div>
      <div className="flex min-w-0 flex-col gap-4"><div><p className="text-xs font-bold text-(--action-primary)">02 / PREVIEW &amp; SAVE</p><h2 className="mt-2 text-[22px] leading-7 font-bold">One contact, one QR code</h2></div><pre className="min-h-48 whitespace-pre-wrap break-words rounded-2xl bg-(--surface-canvas) p-4 text-xs leading-5 text-(--text-secondary)">{card}</pre><BulkQrTool inputRows={row} /></div>
    </div>
  </section>;
}

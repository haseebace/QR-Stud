"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";

export function BarcodeWorkspace() {
  const [value, setValue] = useState("");
  return <section aria-label="Barcode concept workspace" className="rounded-3xl outline outline-1 -outline-offset-1 outline-(--border-subtle) bg-(--surface-default) p-4 lg:p-8">
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
      <div className="flex flex-col gap-4">
        <p className="text-xs font-bold text-(--action-primary)">01 / CHOOSE A FORMAT</p>
        <h2 className="text-[22px] leading-7 font-bold">Barcode output is planned next.</h2>
        <p className="text-base leading-6 text-(--text-secondary)">The current MVP generates QR code PNGs. Barcode encoders, label sheets, and barcode downloads are not enabled in this preview.</p>
        <label className="flex flex-col gap-2">
          <span className="font-bold">Barcode value</span>
          <input aria-label="Barcode value" value={value} onChange={event => setValue(event.target.value)} className="min-h-12 rounded-2xl bg-(--surface-canvas) px-4 py-3 outline outline-1 -outline-offset-1 outline-(--border-subtle)" />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-bold">Format</span>
          <select disabled defaultValue="code128" className="min-h-12 rounded-2xl bg-(--surface-canvas) px-4 py-3 opacity-70 outline outline-1 -outline-offset-1 outline-(--border-subtle)">
            <option value="code128">Code 128 · planned</option>
            <option value="ean13">EAN-13 · planned</option>
          </select>
        </label>
      </div>
      <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-3xl bg-(--surface-canvas) p-6 text-center">
        <div className="flex h-32 w-full max-w-[360px] items-center justify-center rounded-2xl outline outline-1 -outline-offset-1 outline-(--border-subtle) bg-(--surface-default) p-4" aria-label="Barcode preview unavailable">
          <p className="text-sm leading-6 text-(--text-secondary)">{value ? "Barcode preview is planned." : "Enter a value to preview a barcode."}</p>
        </div>
        <p className="text-sm leading-6 text-(--text-secondary)">{value ? `Value entered: ${value}` : "No barcode value entered yet."}</p>
        <ButtonLink href="/bulk-qr-code-generator">Use the working QR generator</ButtonLink>
      </div>
    </div>
  </section>;
}

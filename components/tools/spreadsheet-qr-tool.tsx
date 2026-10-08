"use client";

import { useRef, useState } from "react";
import type { QrRow } from "@/lib/qr/types";
import { FileImport } from "./file-import";
import { BulkQrTool } from "./bulk-qr-tool";
import { Card } from "@/components/ui/card";

export function SpreadsheetQrTool() {
  const [rows, setRows] = useState<QrRow[] | null>(null);
  const settings = useRef<HTMLDivElement>(null);
  return <div className="font-primary flex flex-col gap-4 lg:gap-6">
    <Card className="p-4 lg:p-8">
      <FileImport onContinue={next => { setRows(next); requestAnimationFrame(() => settings.current?.scrollIntoView({ behavior: "smooth", block: "start" })); }} onReset={() => setRows(null)} />
    </Card>
    {rows && <div ref={settings} id="mapped-qr-options"><BulkQrTool inputRows={rows} /></div>}
  </div>;
}

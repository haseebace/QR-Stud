"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prepareRows } from "@/lib/qr/input";
import { runBatch } from "@/lib/qr/run-batch";
import type { QrRow, QrSettings } from "@/lib/qr/types";

export interface BatchView {
  phase: "idle" | "generating" | "done" | "cancelled" | "error";
  percent: number;
  stage: string;
  previews: { filename: string; url: string }[];
  zipUrl: string | null;
  count: number;
  errors: string[];
}
const emptyView: BatchView = { phase: "idle", percent: 0, stage: "", previews: [], zipUrl: null, count: 0, errors: [] };

export function useQrBatch() {
  const [view, setView] = useState<BatchView>(emptyView);
  const controller = useRef<AbortController | null>(null);
  const urls = useRef<string[]>([]);
  const release = useCallback(() => { urls.current.forEach(url => URL.revokeObjectURL(url)); urls.current = []; }, []);
  useEffect(() => () => { controller.current?.abort(); release(); }, [release]);
  const reset = useCallback(() => {
    controller.current?.abort(); controller.current = null; release(); setView(emptyView);
  }, [release]);
  const cancel = useCallback(() => {
    controller.current?.abort(); controller.current = null; release(); setView({ ...emptyView, phase: "cancelled", stage: "Generation cancelled. Your input and settings are preserved." });
  }, [release]);
  const generate = useCallback(async (rows: QrRow[], settings: QrSettings, deduplicate: boolean) => {
    controller.current?.abort(); release();
    const current = new AbortController(); controller.current = current;
    setView({ ...emptyView, phase: "generating", stage: "Preparing your batch" });
    try {
      const result = await runBatch(prepareRows(rows, deduplicate), settings, current.signal, (percent, stage) => {
        if (!current.signal.aborted) setView(previous => ({ ...previous, percent, stage }));
      });
      if (current.signal.aborted) return null;
      const zipUrl = URL.createObjectURL(new Blob([result.zip], { type: "application/zip" }));
      const previews = result.previews.map(p => ({ filename: p.filename, url: URL.createObjectURL(new Blob([p.png], { type: "image/png" })) }));
      urls.current = [zipUrl, ...previews.map(p => p.url)];
      const completed: BatchView = { phase: "done", percent: 100, stage: `${result.count} QR codes ready`, previews, zipUrl, count: result.count, errors: result.errors.map(e => `Row ${e.row}: ${e.message}`) };
      setView(completed);
      return completed;
    } catch (error) {
      if (!current.signal.aborted) setView({ ...emptyView, phase: "error", errors: [error instanceof Error ? error.message : "Generation failed. Please try again."] });
      return null;
    }
  }, [release]);
  return { view, generate, reset, cancel };
}

export function downloadUrl(url: string, filename: string) {
  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = filename; anchor.click();
}

"use client";

import posthog from "posthog-js";
import { useRef, useState } from "react";
import { ArtworkIcon } from "@/components/ui/artwork-icon";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/field";
import { PrivacyNote } from "@/components/ui/privacy-note";
import { importFile, sampleSheet, type InputSheet } from "@/lib/qr/import-file";
import type { QrRow } from "@/lib/qr/types";
import { posthogLog } from "@/lib/posthog-log";

export function FileImport({
  onContinue,
  onReset,
  compact = false,
}: {
  onContinue: (rows: QrRow[]) => void;
  onReset?: () => void;
  compact?: boolean;
}) {
  const [sheets, setSheets] = useState<InputSheet[]>([]);
  const [sheetIndex, setSheetIndex] = useState(0);
  const [contentColumn, setContentColumn] = useState(1);
  const [nameColumn, setNameColumn] = useState(0);
  const [fileName, setFileName] = useState("");
  const [isSample, setIsSample] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const sequence = useRef(0);
  const sheet = sheets[sheetIndex];
  const mapped =
    sheet?.rows.map((r, i) => ({
      content: r[contentColumn]?.trim() ?? "",
      name:
        (nameColumn >= 0 ? r[nameColumn]?.trim() : "") ||
        `qr-${String(i + 1).padStart(3, "0")}`,
      row: i + 2,
    })) ?? [];
  function applySheets(next: InputSheet[], name: string, sample = false) {
    if (!next.length)
      throw new Error("No worksheet with a header and data rows was found.");
    setSheets(next);
    setSheetIndex(0);
    setFileName(name);
    setIsSample(sample);
    const urlIndex = next[0].headers.findIndex((h) =>
      /url|content|link/i.test(h),
    );
    setContentColumn(urlIndex < 0 ? 0 : urlIndex);
    setNameColumn(next[0].headers.length > 1 ? 0 : -1);
  }
  async function load(file?: File) {
    if (!file) return;
    const token = ++sequence.current;
    onReset?.();
    setBusy(true);
    setError("");
    try {
      const next = await importFile(file);
      if (token === sequence.current) {
        applySheets(next, file.name);
        const importProperties = {
          file_type: file.name.toLowerCase().endsWith(".csv") ? "csv" : "xlsx",
          worksheet_count: next.length,
          row_count: next.reduce(
            (count, inputSheet) => count + inputSheet.rows.length,
            0,
          ),
        };
        posthog.capture("spreadsheet_imported", importProperties);
        posthogLog.info("spreadsheet imported", importProperties);
      }
    } catch (e) {
      if (token === sequence.current)
        setError(e instanceof Error ? e.message : "Could not read that file.");
    } finally {
      if (token === sequence.current) setBusy(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  }
  return (
    <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
      {!compact && (
        <h2 className="text-[22px] leading-7 font-bold">
          01 / Import your Excel or CSV file
        </h2>
      )}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          void load(e.dataTransfer.files[0]);
        }}
        className="flex flex-col items-start gap-2 rounded-[var(--radius-xl)] bg-[var(--surface-canvas)] p-4 text-left lg:items-center lg:gap-4 lg:p-8 lg:text-center"
      >
        <ArtworkIcon name="upload" size={80} />
        <h3 className="w-full text-[22px] leading-7 font-bold">
          {busy ? (
            "Reading your file…"
          ) : (
            <>
              <span className="lg:hidden">Choose an Excel or CSV file</span>
              <span className="hidden lg:inline">
                Drop a CSV or Excel file here
              </span>
            </>
          )}
        </h3>
        <input
          ref={fileInput}
          type="file"
          accept=".csv,.xlsx"
          aria-label="Choose CSV or Excel file"
          className="sr-only"
          onChange={(e) => void load(e.target.files?.[0])}
        />
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row lg:gap-4">
          <Button disabled={busy} onClick={() => fileInput.current?.click()}>
            Choose file
          </Button>
          <Button
            variant="secondary"
            disabled={busy}
            onClick={() => {
              sequence.current++;
              setError("");
              onReset?.();
              applySheets([sampleSheet], "products.xlsx", true);
              posthog.capture("spreadsheet_sample_loaded", {
                worksheet_count: 1,
                row_count: sampleSheet.rows.length,
              });
            }}
          >
            Use a sample spreadsheet
          </Button>
        </div>
        <p className="w-full text-sm leading-6 text-[var(--text-secondary)]">
          <span className="lg:hidden">.csv or .xlsx · browser processing</span>
          <span className="hidden lg:inline">
            .csv or .xlsx · Processing stays in your browser · No account
            required
          </span>
        </p>
      </div>
      {error && (
        <p
          role="alert"
          className="rounded-2xl bg-[var(--status-error-surface)] p-4 text-[var(--status-error)]"
        >
          {error}
        </p>
      )}
      <p
        className="text-sm leading-6 font-bold text-[var(--action-primary)]"
        aria-live="polite"
      >
        {sheet
          ? `${isSample ? "Sample / " : "Loaded / "}${fileName} · ${sheet.rows.length} data rows`
          : "Choose a file to see its rows"}
      </p>
      <div
        className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "lg:grid-cols-3 lg:gap-6"}`}
      >
        <SelectField
          disabled={busy || !sheet}
          id={compact ? "bulk-sheet" : "sheet"}
          label="Worksheet"
          value={sheetIndex}
          onChange={(e) => {
            setSheetIndex(Number(e.target.value));
            setContentColumn(0);
            setNameColumn(-1);
            onReset?.();
          }}
        >
          {sheets.map((s, i) => (
            <option key={s.name} value={i}>
              {s.name}
            </option>
          ))}
        </SelectField>
        <SelectField
          disabled={busy || !sheet}
          id={compact ? "bulk-content-column" : "content-column"}
          label="QR content column"
          value={contentColumn}
          onChange={(e) => {
            setContentColumn(Number(e.target.value));
            onReset?.();
          }}
        >
          {sheet?.headers.map((h, i) => (
            <option key={h} value={i}>
              {h}
            </option>
          ))}
        </SelectField>
        <SelectField
          disabled={busy || !sheet}
          id={compact ? "bulk-name-column" : "name-column"}
          label="File name (optional)"
          value={nameColumn}
          onChange={(e) => {
            setNameColumn(Number(e.target.value));
            onReset?.();
          }}
        >
          <option value={-1}>Row numbers</option>
          {sheet?.headers.map((h, i) => (
            <option key={h} value={i}>
              {h}
            </option>
          ))}
        </SelectField>
      </div>
      {!compact && (
        <h2 className="text-[22px] leading-7 font-bold">02 / Check the data</h2>
      )}
      {!sheet && (
        <p className="rounded-[var(--radius-xl)] bg-[var(--surface-canvas)] p-4 text-sm leading-6 text-[var(--text-secondary)]">
          Choose a file or use the sample spreadsheet to map your QR content and
          file names.
        </p>
      )}
      {sheet && (
        <div className="hidden overflow-x-auto rounded-[var(--radius-xl)] lg:block">
          <table className="w-full table-fixed text-left">
            <caption className="sr-only">First five mapped rows</caption>
            <thead className="bg-[var(--surface-subtle)]">
              <tr>
                <th className="w-[72px] p-4">Row</th>
                <th className="p-4">
                  {sheet?.headers[nameColumn] ?? "File name"}
                </th>
                <th className="p-4">
                  {sheet?.headers[contentColumn] ?? "QR content"}
                </th>
                <th className="w-[128px] p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {mapped.slice(0, 5).map((r, i) => (
                <tr key={r.row}>
                  <td className="p-4 text-right">{i + 1}</td>
                  <td className="break-words p-4">{r.name || `qr-${i + 1}`}</td>
                  <td className="break-all p-4">{r.content || "Empty"}</td>
                  <td className="p-4 text-[var(--action-primary)]">
                    {r.content ? "Ready" : "Skipped"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {sheet && (
        <div className="flex flex-col gap-4 lg:hidden">
          {mapped.slice(0, 3).map((r, i) => (
            <div
              key={r.row}
              className="flex flex-col gap-3 rounded-[var(--radius-xl)] bg-[var(--surface-canvas)] p-4"
            >
              <p className="text-xs leading-4 font-bold text-[var(--action-primary)]">
                ROW {String(i + 1).padStart(2, "0")} /{" "}
                {r.content ? "READY" : "SKIPPED"}
              </p>
              <div className="flex flex-col gap-1">
                <p className="text-xs leading-4 font-bold text-[var(--text-secondary)]">
                  File name
                </p>
                <p className="break-words text-sm leading-6">{r.name}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs leading-4 font-bold text-[var(--text-secondary)]">
                  QR content
                </p>
                <p className="break-all text-sm leading-6">
                  {r.content || "Empty"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-4 sm:flex-row">
        <Button
          disabled={busy || !mapped.some((r) => r.content)}
          onClick={() => {
            onContinue(mapped);
            posthog.capture("spreadsheet_rows_mapped", {
              input_source: isSample ? "sample" : "upload",
              mapped_row_count: mapped.length,
              ready_row_count: mapped.filter((row) => row.content).length,
            });
          }}
        >
          {compact ? "Use these rows" : "Continue to QR options"}
        </Button>
        <Button
          variant="secondary"
          disabled={busy}
          onClick={() => fileInput.current?.click()}
        >
          Replace file
        </Button>
      </div>
      {!compact && (
        <PrivacyNote>
          <span className="text-sm leading-6">
            Your spreadsheet stays on your device. The file is processed in your
            browser and is not uploaded for QR generation. Browser capacity
            varies with the file, image size, and device memory.
          </span>
        </PrivacyNote>
      )}
    </div>
  );
}

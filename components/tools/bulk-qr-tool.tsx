"use client";

import Image from "next/image";
import posthog from "posthog-js";
import { useState } from "react";
import { ChevronDown, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SelectField, inputStyles } from "@/components/ui/field";
import { PrivacyNote } from "@/components/ui/privacy-note";
import { FileImport } from "./file-import";
import { downloadUrl, useQrBatch } from "./use-qr-batch";
import { parsePaste, prepareRows } from "@/lib/qr/input";
import { defaultSettings, type QrRow, type QrSettings } from "@/lib/qr/types";
import { posthogLog } from "@/lib/posthog-log";

const example =
  "https://example.com/product-a\nhttps://example.com/product-b\nhttps://example.com/product-c";
const titleClass = "text-[22px] leading-7 font-bold";

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex min-w-0 flex-col gap-2">
      <span className="font-bold">{label}</span>
      <span
        className={`${inputStyles} relative flex items-center justify-between gap-2 [&:has(:focus-visible)]:outline-2 [&:has(:focus-visible)]:outline-offset-4 [&:has(:focus-visible)]:outline-[var(--action-primary)]`}
      >
        <span>{value.toUpperCase()}</span>
        <ChevronDown
          className="size-6 shrink-0 text-[var(--text-secondary)]"
          aria-hidden="true"
        />
        <input
          type="color"
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </span>
    </label>
  );
}

export function BulkQrTool({ inputRows }: { inputRows?: QrRow[] }) {
  const [text, setText] = useState("");
  const [tab, setTab] = useState<"paste" | "upload">("paste");
  const [uploadedRows, setUploadedRows] = useState<QrRow[]>([]);
  const [settings, setSettings] = useState<QrSettings>(defaultSettings);
  const [deduplicate, setDeduplicate] = useState(true);
  const [selected, setSelected] = useState(0);
  const batch = useQrBatch();
  const rows = inputRows ?? (tab === "paste" ? parsePaste(text) : uploadedRows);
  const prepared = prepareRows(rows, deduplicate);
  const running = batch.view.phase === "generating";
  const currentPreview = batch.view.previews[selected];
  const filenames =
    batch.view.phase === "done"
      ? batch.view.previews.map((p) => p.filename)
      : prepared.slice(0, 3).map((r) => r.filename);
  function updateSettings<K extends keyof QrSettings>(
    key: K,
    value: QrSettings[K],
  ) {
    batch.reset();
    setSelected(0);
    setSettings((previous) => ({ ...previous, [key]: value }));
  }
  function changeTab(next: "paste" | "upload") {
    setTab(next);
    batch.reset();
    setSelected(0);
  }
  const captureProperties = {
    input_source: inputRows ? "mapped_spreadsheet" : tab,
    qr_count: prepared.length,
    image_size: settings.size,
    error_correction: settings.correction,
    margin_modules: settings.margin,
    deduplication_enabled: deduplicate,
  };
  async function generate() {
    const result = await batch.generate(rows, settings, deduplicate);
    if (result) {
      posthog.capture("qr_batch_generated", captureProperties);
      posthogLog.info("qr batch generated", {
        ...captureProperties,
        qr_count: result.count,
      });
    }
  }
  async function save(kind: "png" | "zip") {
    const result =
      batch.view.phase === "done"
        ? batch.view
        : await batch.generate(rows, settings, deduplicate);
    if (!result) return;
    if (kind === "zip" && result.zipUrl) {
      downloadUrl(result.zipUrl, "qr-stud-batch.zip");
      posthog.capture("qr_zip_downloaded", {
        ...captureProperties,
        qr_count: result.count,
      });
    }
    if (kind === "png") {
      const image = result.previews[selected] ?? result.previews[0];
      if (image) {
        downloadUrl(image.url, image.filename);
        posthog.capture("qr_png_downloaded", {
          ...captureProperties,
          qr_count: result.count,
        });
      }
    }
  }
  return (
    <Card className="font-primary flex flex-col gap-4 p-4 lg:gap-6 lg:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-8">
        <div className="flex min-w-0 flex-1 flex-col gap-4 lg:gap-6">
          <h2 className={titleClass}>
            {inputRows ? "01 / Review your mapped rows" : "01 / Add your data"}
          </h2>
          {!inputRows && (
            <>
              <div
                role="tablist"
                aria-label="Input method"
                className="grid grid-cols-2 gap-2 rounded-[var(--radius-md)] bg-[var(--surface-subtle)] p-2"
              >
                {(["paste", "upload"] as const).map((value) => (
                  <button
                    type="button"
                    role="tab"
                    key={value}
                    id={`input-${value}`}
                    aria-controls={`panel-${value}`}
                    aria-selected={tab === value}
                    tabIndex={tab === value ? 0 : -1}
                    onClick={() => changeTab(value)}
                    onKeyDown={(e) => {
                      if (
                        !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
                          e.key,
                        )
                      )
                        return;
                      e.preventDefault();
                      const next =
                        e.key === "Home"
                          ? "paste"
                          : e.key === "End"
                            ? "upload"
                            : value === "paste"
                              ? "upload"
                              : "paste";
                      changeTab(next);
                      document.getElementById(`input-${next}`)?.focus();
                    }}
                    className={`min-h-12 rounded-[var(--radius-md)] px-4 py-3 ${tab === value ? "bg-[var(--surface-default)] font-bold text-[var(--action-primary)]" : "text-[var(--text-secondary)]"}`}
                  >
                    {value === "paste" ? "Paste a list" : "Upload a file"}
                  </button>
                ))}
              </div>
              {tab === "paste" ? (
                <div
                  id="panel-paste"
                  role="tabpanel"
                  aria-labelledby="input-paste"
                  className="flex flex-col gap-4 lg:gap-6"
                >
                  <label htmlFor="qr-list" className="font-bold">
                    One URL or text value per line
                  </label>
                  <textarea
                    id="qr-list"
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      batch.reset();
                      setSelected(0);
                    }}
                    spellCheck={false}
                    className="h-40 min-h-40 w-full resize-y rounded-[var(--radius-xl)] outline outline-1 -outline-offset-1 outline-[var(--border-subtle)] bg-[var(--surface-canvas)] p-4 text-base leading-6 text-[var(--text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--action-primary)]"
                  />
                </div>
              ) : (
                <div
                  id="panel-upload"
                  role="tabpanel"
                  aria-labelledby="input-upload"
                >
                  <FileImport
                    compact
                    onContinue={(r) => {
                      setUploadedRows(r);
                      batch.reset();
                      setSelected(0);
                    }}
                    onReset={() => {
                      setUploadedRows([]);
                      batch.reset();
                    }}
                  />
                </div>
              )}
            </>
          )}
          {inputRows && (
            <p className="rounded-2xl bg-[var(--surface-canvas)] p-4 text-[var(--text-secondary)]">
              {prepared.length} mapped values are ready. Choose shared QR
              options, then generate your batch.
            </p>
          )}
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            {prepared.length} items · Blank lines skipped · Whitespace trimmed
          </p>
          <div className="flex flex-col gap-4">
            <h2 className={titleClass}>02 / Set your QR options</h2>
            <div className="grid grid-cols-2 gap-4">
              <SelectField
                id="qr-size"
                label="Size"
                value={settings.size}
                onChange={(e) => updateSettings("size", Number(e.target.value))}
              >
                {[256, 512, 1024].map((v) => (
                  <option value={v} key={v}>
                    {v} px
                  </option>
                ))}
              </SelectField>
              <SelectField
                id="qr-margin"
                label="Margin"
                value={settings.margin}
                onChange={(e) =>
                  updateSettings("margin", Number(e.target.value))
                }
              >
                {[0, 2, 4, 8].map((v) => (
                  <option value={v} key={v}>
                    {v} modules
                  </option>
                ))}
              </SelectField>
              <SelectField
                id="qr-correction"
                label="Error correction"
                value={settings.correction}
                onChange={(e) =>
                  updateSettings(
                    "correction",
                    e.target.value as QrSettings["correction"],
                  )
                }
              >
                {[
                  ["L", "L · compact"],
                  ["M", "M · balanced"],
                  ["Q", "Q · resilient"],
                  ["H", "H · strongest"],
                ].map(([v, label]) => (
                  <option value={v} key={v}>
                    {label}
                  </option>
                ))}
              </SelectField>
              <SelectField
                id="qr-format"
                label="Format"
                value="PNG"
                onChange={() => {}}
              >
                <option>PNG</option>
              </SelectField>
              <ColorField
                label="Foreground"
                value={settings.foreground}
                onChange={(v) => updateSettings("foreground", v)}
              />
              <ColorField
                label="Background"
                value={settings.background}
                onChange={(v) => updateSettings("background", v)}
              />
            </div>
            <p className="rounded-[var(--radius-md)] bg-[var(--surface-subtle)] p-3 text-sm leading-6 text-[var(--text-secondary)]">
              PNG is the supported format. Keep the quiet zone clear and use the
              print-size guide before producing labels.
            </p>
          </div>
          <label className="flex min-h-12 cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={deduplicate}
              onChange={(e) => {
                setDeduplicate(e.target.checked);
                batch.reset();
                setSelected(0);
              }}
              className="size-6 shrink-0 accent-[var(--action-primary)]"
            />
            <span>Remove duplicate values</span>
          </label>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
            <Button
              disabled={running || !prepared.length}
              onClick={() => {
                setSelected(0);
                void generate();
              }}
            >
              Generate {prepared.length} QR codes
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setText(example);
                setTab("paste");
                batch.reset();
                setSelected(0);
              }}
              disabled={Boolean(inputRows)}
            >
              Try an example list
            </Button>
          </div>
          {prepared.length > 1000 && (
            <p className="rounded-2xl bg-[var(--status-warning-surface)] p-4 text-[var(--status-warning)]">
              This is a large batch. Smaller images or separate batches can
              reduce memory use. Browser capacity varies by device, image size,
              and payload length.
            </p>
          )}
          {settings.margin < 4 && (
            <p className="text-sm leading-6 text-[var(--status-warning)]">
              A quiet zone of at least four modules is recommended for reliable
              scanning.
            </p>
          )}
          {running && (
            <div
              role="status"
              className="flex flex-col gap-4 rounded-2xl bg-[var(--surface-primary)] p-4"
            >
              <p className="font-bold text-[var(--action-primary)]">
                {batch.view.stage} · {batch.view.percent}%
              </p>
              <progress
                max={100}
                value={batch.view.percent}
                aria-label="Batch generation progress"
                className="h-2 w-full overflow-hidden rounded-2xl bg-[var(--surface-subtle)] accent-[var(--action-primary)] [&::-moz-progress-bar]:bg-[var(--action-primary)] [&::-webkit-progress-bar]:bg-[var(--surface-subtle)] [&::-webkit-progress-value]:bg-[var(--action-primary)]"
              />
              <Button variant="secondary" onClick={batch.cancel}>
                Cancel generation
              </Button>
            </div>
          )}
          {batch.view.phase === "cancelled" && (
            <p role="status" className="text-[var(--text-secondary)]">
              {batch.view.stage}
            </p>
          )}
          {batch.view.errors.length > 0 && (
            <div
              role="alert"
              className="rounded-2xl bg-[var(--status-error-surface)] p-4 text-[var(--status-error)]"
            >
              <p className="font-bold">Review your input</p>
              <ul className="mt-2 list-inside list-disc">
                {batch.view.errors.slice(0, 10).map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <aside
          aria-label="QR preview and downloads"
          className="flex min-w-0 flex-col gap-4 rounded-[var(--radius-xl)] bg-[var(--surface-canvas)] p-4 lg:w-[416px] lg:shrink-0 lg:p-6"
        >
          <h2 className={titleClass}>03 / Preview and download</h2>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            {batch.view.phase === "done"
              ? `${batch.view.count} generated codes · Check one before printing`
              : prepared.length
                ? `${prepared.length} items · Check one before printing`
                : "No items to preview yet"}
          </p>
          <div className="flex h-56 items-center justify-center rounded-[var(--radius-xl)] bg-[var(--surface-default)]">
            {currentPreview ? (
              <Image
                src={currentPreview.url}
                alt={`QR code for ${currentPreview.filename}`}
                width={160}
                height={160}
                unoptimized
                className="size-40 object-contain"
              />
            ) : (
              <QrCode className="size-40" aria-hidden="true" />
            )}
          </div>
          <p className="break-all font-bold">
            {filenames[selected] ?? "No items yet"}
            {filenames[selected] ? " · selected" : ""}
          </p>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            {settings.size} × {settings.size} px · PNG · {settings.correction}{" "}
            correction
          </p>
          <div className="grid grid-cols-2 gap-2 lg:gap-4">
            {filenames
              .map((filename, index) => ({ filename, index }))
              .filter((p) => p.index !== selected)
              .slice(0, 2)
              .map((p) => (
                <button
                  key={p.filename}
                  type="button"
                  aria-label={`Preview ${p.filename}`}
                  onClick={() => setSelected(p.index)}
                  className="flex min-w-0 flex-col gap-2 text-left"
                >
                  <span className="flex h-28 w-full items-center justify-center rounded-[var(--radius-md)] bg-[var(--surface-default)]">
                    {batch.view.previews[p.index] ? (
                      <Image
                        src={batch.view.previews[p.index].url}
                        alt=""
                        width={80}
                        height={80}
                        unoptimized
                        className="size-20 object-contain"
                      />
                    ) : (
                      <QrCode className="size-20" aria-hidden="true" />
                    )}
                  </span>
                  <span className="break-all text-xs leading-4 text-[var(--text-secondary)]">
                    {p.filename}
                  </span>
                </button>
              ))}
          </div>
          <Button
            variant="secondary"
            disabled={running || !prepared.length}
            onClick={() => void save("png")}
          >
            Download this PNG
          </Button>
          <Button
            disabled={running || !prepared.length}
            onClick={() => void save("zip")}
          >
            Download {batch.view.count || prepared.length} codes · ZIP
          </Button>
          <p
            aria-live="polite"
            className="text-xs leading-4 text-[var(--text-secondary)]"
          >
            {batch.view.phase === "done"
              ? "Generated on your device · Scan a sample before printing"
              : "Preview area · Generate a batch to inspect real codes"}
          </p>
        </aside>
      </div>
      <PrivacyNote />
    </Card>
  );
}

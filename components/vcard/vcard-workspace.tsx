"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import posthog from "posthog-js";
import { ChevronDown, Printer, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inputStyles, SelectField } from "@/components/ui/field";
import { downloadUrl, useQrBatch } from "@/components/tools/use-qr-batch";
import { defaultSettings, type QrSettings } from "@/lib/qr/types";
import { serializeVCard, type VCardFields } from "@/lib/vcard/serialize";
import { posthogLog } from "@/lib/posthog-log";

const initial: VCardFields = {
  firstName: "",
  lastName: "",
  organization: "",
  phone: "",
  email: "",
  website: "",
};
const fields: [keyof VCardFields, string][] = [
  ["firstName", "First name"],
  ["lastName", "Last name"],
  ["organization", "Organization"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["website", "Website"],
];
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
        className={`${inputStyles} relative flex items-center justify-between gap-2 [&:has(:focus-visible)]:outline-2 [&:has(:focus-visible)]:outline-offset-4 [&:has(:focus-visible)]:outline-(--action-primary)`}
      >
        <span>{value.toUpperCase()}</span>
        <ChevronDown
          className="size-6 shrink-0 text-(--text-secondary)"
          aria-hidden="true"
        />
        <input
          type="color"
          aria-label={label}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </span>
    </label>
  );
}

function VCardQrPanel({
  content,
  filename,
  hasContent,
}: {
  content: string;
  filename: string;
  hasContent: boolean;
}) {
  const [settings, setSettings] = useState<QrSettings>(defaultSettings);
  const { view, generate: generateBatch, reset } = useQrBatch();
  const rows = useMemo(
    () => (hasContent ? [{ row: 1, name: filename, content }] : []),
    [content, filename, hasContent],
  );
  const preview = view.previews[0];
  const running = view.phase === "generating";

  useEffect(() => {
    reset();
  }, [content, filename, reset]);

  function updateSettings<K extends keyof QrSettings>(
    key: K,
    value: QrSettings[K],
  ) {
    reset();
    setSettings((previous) => ({ ...previous, [key]: value }));
  }

  const captureProperties = {
    image_size: settings.size,
    error_correction: settings.correction,
    margin_modules: settings.margin,
  };

  async function generate() {
    if (!rows.length) return;
    const result = await generateBatch(rows, settings, false);
    if (result) {
      posthog.capture("vcard_qr_generated", captureProperties);
      posthogLog.info("vcard qr generated", {
        ...captureProperties,
        qr_count: result.count,
      });
    }
  }

  async function downloadPng() {
    const result =
      view.phase === "done" ? view : await generateBatch(rows, settings, false);
    const image = result?.previews[0];
    if (image) {
      downloadUrl(image.url, image.filename);
      posthog.capture("vcard_qr_downloaded", captureProperties);
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-6 rounded-3xl bg-(--surface-primary) p-4 lg:p-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-bold text-(--action-primary)">
          02 / PREVIEW &amp; SAVE
        </p>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 className={titleClass}>One contact, one QR code</h2>
          <span className="rounded-full bg-(--surface-default) px-3 py-1 text-xs font-bold text-(--text-secondary)">
            PNG output
          </span>
        </div>
      </div>

      <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.9fr)]">
        <div className="flex min-w-0 flex-col gap-4">
          <pre className="min-h-40 whitespace-pre-wrap break-words rounded-2xl bg-(--surface-canvas) p-4 text-xs leading-5 text-(--text-secondary)">
            {hasContent
              ? content
              : "Enter contact details to preview the vCard data."}
          </pre>
          <div className="flex min-h-64 items-center justify-center rounded-2xl bg-(--surface-default) p-6">
            {preview ? (
              <Image
                src={preview.url}
                alt={`QR code for ${preview.filename}`}
                width={220}
                height={220}
                unoptimized
                className="size-52 max-w-full object-contain"
              />
            ) : (
              <QrCode
                className="size-40 text-(--text-primary)"
                aria-hidden="true"
              />
            )}
          </div>
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p className="max-w-full break-all font-bold">{filename}.png</p>
              <p className="text-sm text-(--text-secondary)">
                {settings.size} × {settings.size} px · {settings.correction}{" "}
                correction
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Button
                disabled={running || !hasContent}
                onClick={() => void generate()}
              >
                Generate QR code
              </Button>
              <Button
                variant="secondary"
                disabled={running || !hasContent}
                onClick={() => void downloadPng()}
              >
                Download PNG
              </Button>
            </div>
            <p
              role="status"
              aria-live="polite"
              className="text-xs leading-4 text-(--text-secondary)"
            >
              {view.phase === "done"
                ? "Generated on your device · Scan before sharing"
                : "Preview stays local until you generate the code"}
            </p>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4 rounded-2xl bg-(--surface-canvas) p-4">
          <div>
            <p className="text-xs font-bold text-(--action-primary)">
              03 / SET YOUR QR OPTIONS
            </p>
            <h3 className="mt-2 text-lg font-bold">Tune the output</h3>
          </div>
          <div className="grid min-w-0 gap-4">
            <SelectField
              id="vcard-qr-size"
              label="Size"
              value={settings.size}
              onChange={(event) =>
                updateSettings("size", Number(event.target.value))
              }
            >
              {[256, 512, 1024].map((value) => (
                <option value={value} key={value}>
                  {value} px
                </option>
              ))}
            </SelectField>
            <SelectField
              id="vcard-qr-margin"
              label="Margin"
              value={settings.margin}
              onChange={(event) =>
                updateSettings("margin", Number(event.target.value))
              }
            >
              {[0, 2, 4, 8].map((value) => (
                <option value={value} key={value}>
                  {value} modules
                </option>
              ))}
            </SelectField>
            <SelectField
              id="vcard-qr-correction"
              label="Error correction"
              value={settings.correction}
              onChange={(event) =>
                updateSettings(
                  "correction",
                  event.target.value as QrSettings["correction"],
                )
              }
            >
              {[
                ["L", "L · compact"],
                ["M", "M · balanced"],
                ["Q", "Q · resilient"],
                ["H", "H · strongest"],
              ].map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </SelectField>
            <SelectField
              id="vcard-qr-format"
              label="Format"
              value="PNG"
              onChange={() => {}}
            >
              <option>PNG</option>
            </SelectField>
            <ColorField
              label="Foreground"
              value={settings.foreground}
              onChange={(value) => updateSettings("foreground", value)}
            />
            <ColorField
              label="Background"
              value={settings.background}
              onChange={(value) => updateSettings("background", value)}
            />
          </div>
          <p className="flex items-start gap-2 rounded-xl bg-(--surface-primary) p-3 text-sm leading-5 text-(--text-secondary)">
            <Printer className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            PNG is the supported download format. For print, keep the quiet zone
            clear, avoid stretching the image, and scan a sample at its final
            size.
          </p>
          {settings.margin < 4 && (
            <p className="text-sm leading-5 text-(--status-warning)">
              A quiet zone of at least four modules is recommended for reliable
              scanning.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function VCardWorkspace() {
  const [values, setValues] = useState(initial);
  const card = useMemo(() => serializeVCard(values), [values]);
  const hasContent = Object.values(values).some((value) => value.trim());
  const filename = `${values.firstName || "contact"}-${values.lastName || "qr"}`;
  return (
    <section
      aria-label="vCard QR workspace"
      className="rounded-3xl bg-(--surface-default) p-4 lg:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-10">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs font-bold text-(--action-primary)">
              01 / MAP YOUR CONTACT
            </p>
            <h2 className="mt-2 text-[22px] leading-7 font-bold">
              Contact fields
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map(([key, label]) => (
              <label key={key} className="flex flex-col gap-2">
                <span className="font-bold">{label}</span>
                <input
                  value={values[key]}
                  onChange={(event) =>
                    setValues((previous) => ({
                      ...previous,
                      [key]: event.target.value,
                    }))
                  }
                  className="min-h-12 rounded-2xl bg-(--surface-canvas) px-4 py-3 outline outline-1 -outline-offset-1 outline-(--border-subtle) focus-visible:outline-2 focus-visible:outline-(--action-primary)"
                />
              </label>
            ))}
          </div>
          <p className="text-sm leading-6 text-(--text-secondary)">
            The vCard text is created locally and passed to the existing QR
            image workflow. No contact data is uploaded or saved automatically.
          </p>
        </div>
        <div className="min-w-0">
          <VCardQrPanel
            content={card}
            filename={filename}
            hasContent={hasContent}
          />
        </div>
      </div>
    </section>
  );
}

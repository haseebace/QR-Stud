import { validateSettings } from "./input";
import type { BatchResult, PreparedRow, QrSettings } from "./types";

interface Callbacks { progress: (percent: number, stage: string) => void; rowError: (row: number, message: string) => void }

async function renderPng(content: string, settings: QrSettings): Promise<ArrayBuffer> {
  const { default: QRCode } = await import("qrcode");
  const qr = QRCode.create(content, { errorCorrectionLevel: settings.correction });
  const canvas = typeof OffscreenCanvas !== "undefined" && typeof OffscreenCanvas.prototype.convertToBlob === "function"
    ? new OffscreenCanvas(settings.size, settings.size)
    : typeof document !== "undefined" ? document.createElement("canvas") : null;
  if (!canvas) throw new Error("Canvas rendering is unavailable in this browser.");
  canvas.width = settings.size;
  canvas.height = settings.size;
  const ctx = canvas.getContext("2d") as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
  if (!ctx) throw new Error("A 2D canvas is unavailable in this browser.");
  ctx.fillStyle = settings.background;
  ctx.fillRect(0, 0, settings.size, settings.size);
  ctx.fillStyle = settings.foreground;
  const scale = settings.size / (qr.modules.size + settings.margin * 2);
  if (scale < 1) throw new Error("This content is too dense for the selected image size.");
  for (let y = 0; y < qr.modules.size; y++) {
    for (let x = 0; x < qr.modules.size; x++) {
      if (!qr.modules.get(y, x)) continue;
      const left = Math.floor((x + settings.margin) * scale), top = Math.floor((y + settings.margin) * scale);
      ctx.fillRect(left, top, Math.floor((x + settings.margin + 1) * scale) - left, Math.floor((y + settings.margin + 1) * scale) - top);
    }
  }
  const blob = "convertToBlob" in canvas
    ? await canvas.convertToBlob({ type: "image/png" })
    : await new Promise<Blob>((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error("PNG export failed.")), "image/png"));
  canvas.width = 1;
  canvas.height = 1;
  return blob.arrayBuffer();
}

export async function generateBatch(rows: PreparedRow[], settings: QrSettings, callbacks: Callbacks, signal?: AbortSignal): Promise<BatchResult> {
  validateSettings(settings);
  if (!rows.length) throw new Error("Add at least one non-empty value first.");
  const check = () => { if (signal?.aborted) throw new DOMException("Generation cancelled", "AbortError"); };
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  const previews: BatchResult["previews"] = [], errors: BatchResult["errors"] = [];
  let count = 0;
  for (let i = 0; i < rows.length; i++) {
    check();
    const row = rows[i];
    try {
      const png = await renderPng(row.content, settings);
      check();
      zip.file(row.filename, png);
      if (previews.length < 3) previews.push({ filename: row.filename, png });
      count++;
    } catch (error) {
      check();
      const message = error instanceof Error ? error.message : "Unable to encode this row.";
      errors.push({ row: row.row, message });
      callbacks.rowError(row.row, message);
    }
    callbacks.progress(Math.round(((i + 1) / rows.length) * 75), `Generating ${i + 1} of ${rows.length}`);
    if (i % 8 === 0) await new Promise(resolve => setTimeout(resolve, 0));
  }
  check();
  if (!count) throw new Error("No codes could be generated. Shorten the content or change your QR settings.");
  const binary = await zip.generateAsync({ type: "uint8array", compression: "DEFLATE", compressionOptions: { level: 3 } }, metadata => {
    check();
    callbacks.progress(75 + Math.round(metadata.percent / 4), "Creating your ZIP");
  });
  check();
  return { zip: binary.buffer as ArrayBuffer, previews, errors, count };
}

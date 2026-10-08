import type { PreparedRow, QrRow, QrSettings } from "./types";

export function parsePaste(text: string): QrRow[] {
  return text.split(/\r?\n/).map((content, i) => ({ content: content.trim(), row: i + 1 })).filter(r => r.content);
}

export function filenameBase(value: string, row: number): string {
  let base = value.replaceAll("\\", "/").split("/").filter(Boolean).at(-1) ?? "";
  base = Array.from(base).map(c => c.charCodeAt(0) < 32 ? "_" : c).join("");
  base = base.replace(/[<>:"|?*]/g, "_").replace(/\.png$/i, "").replace(/^[.\s]+|[.\s]+$/g, "").replace(/\s+/g, "-").toLowerCase().slice(0, 96);
  if (!base) base = `qr-${String(row).padStart(3, "0")}`;
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(base)) base = `_${base}`;
  return base;
}

function inferredName(row: QrRow): string {
  if (row.name?.trim()) return row.name;
  try {
    const url = new URL(row.content);
    if (["http:", "https:"].includes(url.protocol)) return decodeURIComponent(url.pathname.split("/").filter(Boolean).at(-1) ?? "");
  } catch { /* Plain text is a valid QR payload too. */ }
  return "";
}

export function prepareRows(rows: QrRow[], deduplicate: boolean): PreparedRow[] {
  const contentSeen = new Set<string>(), fileSeen = new Set<string>();
  const prepared: PreparedRow[] = [];
  for (const row of rows) {
    const content = row.content.trim();
    if (!content || (deduplicate && contentSeen.has(content))) continue;
    contentSeen.add(content);
    const base = filenameBase(inferredName({ ...row, content }), row.row);
    let filename = `${base}.png`, suffix = 2;
    while (fileSeen.has(filename)) filename = `${base}-${suffix++}.png`;
    fileSeen.add(filename);
    prepared.push({ ...row, content, filename });
  }
  return prepared;
}

export function validateSettings(settings: QrSettings): void {
  if (!Number.isInteger(settings.size) || settings.size < 128 || settings.size > 1024) throw new Error("Choose an image size between 128 and 1024 px.");
  if (!Number.isInteger(settings.margin) || settings.margin < 0 || settings.margin > 16) throw new Error("Choose a margin between 0 and 16 modules.");
  if (!["L", "M", "Q", "H"].includes(settings.correction)) throw new Error("Choose a valid error-correction level.");
  if (![settings.foreground, settings.background].every(c => /^#[a-f\d]{6}$/i.test(c))) throw new Error("Use six-digit hexadecimal colours.");
  if (settings.foreground.toLowerCase() === settings.background.toLowerCase()) throw new Error("Choose different foreground and background colours.");
}

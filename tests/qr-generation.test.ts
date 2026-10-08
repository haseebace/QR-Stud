import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PNG } from "pngjs";
import jsQR from "jsqr";
import JSZip from "jszip";
import { generateBatch } from "../lib/qr/generate";
import { parsePaste, prepareRows } from "../lib/qr/input";
import { runBatch } from "../lib/qr/run-batch";
import { defaultSettings } from "../lib/qr/types";

// This implements the canvas methods used by the renderer, then encodes real PNGs.
// The browser smoke test separately verifies native worker/canvas support.
class TestCanvas {
  pixels: Uint8Array;
  constructor(public width: number, public height: number) { this.pixels = new Uint8Array(width * height * 4); }
  getContext() {
    const context = {
      fillStyle: "#000000",
      fillRect: (x: number, y: number, w: number, h: number) => {
        const colour = context.fillStyle.slice(1).match(/../g)!.map(v => parseInt(v, 16));
        for (let py = y; py < y + h; py++) for (let px = x; px < x + w; px++) {
          const offset = (py * this.width + px) * 4;
          this.pixels.set([...colour, 255], offset);
        }
      },
    };
    return context;
  }
  async convertToBlob() {
    const image = new PNG({ width: this.width, height: this.height });
    image.data = Buffer.from(this.pixels);
    return new Blob([Uint8Array.from(PNG.sync.write(image)).buffer], { type: "image/png" });
  }
}

beforeEach(() => vi.stubGlobal("OffscreenCanvas", TestCanvas));
afterEach(() => vi.unstubAllGlobals());

describe("PNG batch renderer and ZIP", () => {
  it("creates decodable QR PNGs and safely named ZIP entries", async () => {
    const rows = prepareRows(parsePaste("https://example.com/a\nA Unicode message: café"), true);
    const progress: number[] = [];
    const result = await generateBatch(rows, defaultSettings, { progress: p => progress.push(p), rowError: () => {} });
    expect(result.count).toBe(2);
    expect(result.errors).toEqual([]);
    expect(progress.at(-1)).toBe(100);
    const archive = await JSZip.loadAsync(result.zip);
    expect(Object.keys(archive.files)).toEqual(rows.map(r => r.filename));
    for (const row of rows) {
      const png = PNG.sync.read(await archive.file(row.filename)!.async("nodebuffer"));
      expect([png.width, png.height]).toEqual([512, 512]);
      const decoded = jsQR(Uint8ClampedArray.from(png.data), png.width, png.height);
      expect(decoded?.data).toBe(row.content);
    }
  });
  it("reports monotonic progress for generation and ZIP creation", async () => {
    const progress: { percent: number; stage: string }[] = [];
    const rows = prepareRows(parsePaste("first\nsecond"), true);

    await generateBatch(rows, defaultSettings, {
      progress: (percent, stage) => progress.push({ percent, stage }),
      rowError: () => {},
    });

    expect(progress.length).toBeGreaterThan(2);
    expect(progress.map(update => update.percent)).toEqual([...progress.map(update => update.percent)].sort((a, b) => a - b));
    expect(progress.some(update => update.stage.startsWith("Generating "))).toBe(true);
    expect(progress.some(update => update.stage === "Creating your ZIP")).toBe(true);
    expect(progress.at(-1)).toMatchObject({ percent: 100, stage: "Creating your ZIP" });
  });
  it("reports row errors without overwriting valid output", async () => {
    const rows = prepareRows([{ content: "valid", row: 1 }, { content: "x".repeat(10000), row: 2 }], true);
    const rowErrors: number[] = [];
    const result = await generateBatch(rows, defaultSettings, { progress: () => {}, rowError: r => rowErrors.push(r) });
    expect(result.count).toBe(1);
    expect(rowErrors).toEqual([2]);
    expect(result.previews).toHaveLength(1);
  });
  it("fails clearly when every row cannot be encoded", async () => {
    const rows = prepareRows([{ content: "x".repeat(10000), row: 9 }], true);
    const rowErrors: { row: number; message: string }[] = [];

    await expect(generateBatch(rows, defaultSettings, {
      progress: () => {},
      rowError: (row, message) => rowErrors.push({ row, message }),
    })).rejects.toThrow("No codes could be generated");
    expect(rowErrors).toEqual([{ row: 9, message: expect.any(String) }]);
  });
  it("discards a cancelled batch and never returns a partial ZIP", async () => {
    const controller = new AbortController();
    const rows = prepareRows(parsePaste("first\nsecond\nthird"), true);
    await expect(generateBatch(rows, defaultSettings, { progress: () => controller.abort(), rowError: () => {} }, controller.signal)).rejects.toMatchObject({ name: "AbortError" });
  });
  it("uses the local fallback and preserves cancellation errors", async () => {
    const progress: number[] = [];
    const rows = prepareRows(parsePaste("local fallback"), true);
    const result = await runBatch(rows, defaultSettings, new AbortController().signal, percent => progress.push(percent));
    expect(result.count).toBe(1);
    expect(progress.at(-1)).toBe(100);

    const controller = new AbortController();
    controller.abort();
    await expect(runBatch(rows, defaultSettings, controller.signal, () => {})).rejects.toMatchObject({ name: "AbortError" });
  });
  it("does not fetch URL payloads while generating locally", async () => {
    const fetchSpy = vi.fn(() => { throw new Error("network access is forbidden in this test"); });
    vi.stubGlobal("fetch", fetchSpy);

    const rows = prepareRows([{ content: "https://example.com/private?token=should-stay-local", row: 1 }], true);
    const result = await generateBatch(rows, defaultSettings, { progress: () => {}, rowError: () => {} });

    expect(result.count).toBe(1);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
  it("rejects an empty batch", async () => {
    await expect(generateBatch([], defaultSettings, { progress: () => {}, rowError: () => {} })).rejects.toThrow("non-empty");
  });
});

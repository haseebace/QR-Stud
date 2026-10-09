// @vitest-environment jsdom

import { Blob as NodeBlob, File as NodeFile } from "node:buffer";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createElement, type ImgHTMLAttributes } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import JSZip from "jszip";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { BulkQrTool } from "@/components/tools/bulk-qr-tool";
import { SpreadsheetQrTool } from "@/components/tools/spreadsheet-qr-tool";
import { VCardWorkspace } from "@/components/vcard/vcard-workspace";
import { PngCanvas } from "./helpers/png-canvas";

vi.mock("next/image", () => ({
  default: ({ src, alt, width, height }: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string | { src: string } }) =>
    createElement("img", { src: typeof src === "string" ? src : src.src, alt, width, height }),
}));

const blobs = new Map<string, NodeBlob>();
const downloads: { url: string; filename: string }[] = [];

beforeEach(() => {
  blobs.clear(); downloads.length = 0;
  vi.stubGlobal("Blob", NodeBlob);
  vi.stubGlobal("Worker", undefined);
  vi.stubGlobal("OffscreenCanvas", PngCanvas);
  vi.stubGlobal("fetch", vi.fn(() => { throw new Error("QR data must stay local"); }));
  vi.stubGlobal("XMLHttpRequest", vi.fn(() => { throw new Error("QR data must stay local"); }));
  vi.stubGlobal("URL", class extends URL {
    static createObjectURL(blob: Blob | MediaSource) {
      const url = `blob:real-output-${blobs.size + 1}`;
      expect(blob).toBeInstanceOf(NodeBlob);
      blobs.set(url, blob as unknown as NodeBlob);
      return url;
    }
    static revokeObjectURL() { /* Keep test evidence for decoding after cleanup. */ }
  });
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
    downloads.push({ url: this.href, filename: this.download });
  });
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", { configurable: true, value: vi.fn() });
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

async function verifyArchive(expected: Record<string, string>, size: number) {
  const zipDownload = downloads.find(download => download.filename.endsWith(".zip"))!;
  const archive = await JSZip.loadAsync(await blobs.get(zipDownload.url)!.arrayBuffer());
  expect(Object.keys(archive.files).sort()).toEqual(Object.keys(expected).sort());
  for (const [filename, content] of Object.entries(expected)) {
    const png = PNG.sync.read(await archive.file(filename)!.async("nodebuffer"));
    expect([png.width, png.height]).toEqual([size, size]);
    expect(jsQR(Uint8ClampedArray.from(png.data), size, size)?.data).toBe(content);
  }
  expect(fetch).not.toHaveBeenCalled();
  expect(XMLHttpRequest).not.toHaveBeenCalled();
}

describe("connected React-to-PNG/ZIP flows with real encoders and parsers", () => {
  it("pastes, de-duplicates, customizes, previews and downloads decodable PNGs in a ZIP", async () => {
    const user = userEvent.setup();
    render(<BulkQrTool />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: " https://example.com/a\n\nhttps://example.com/a\nCafé test " } });
    await user.selectOptions(screen.getByLabelText("Size"), "256");
    await user.selectOptions(screen.getByLabelText("Error correction"), "H");
    await user.click(screen.getByRole("button", { name: "Generate 2 QR codes" }));
    await screen.findByRole("img", { name: "QR code for a.png" });
    await user.click(screen.getByRole("button", { name: "Download 2 codes · ZIP" }));
    await verifyArchive({ "a.png": "https://example.com/a", "qr-004.png": "Café test" }, 256);
    await user.click(screen.getByRole("button", { name: "Preview qr-004.png" }));
    await user.click(screen.getByRole("button", { name: "Download this PNG" }));
    const single = downloads.find(download => download.filename === "qr-004.png")!;
    const png = PNG.sync.read(Buffer.from(await blobs.get(single.url)!.arrayBuffer()));
    expect(jsQR(Uint8ClampedArray.from(png.data), png.width, png.height)?.data).toBe("Café test");
  });

  it.each(["csv", "xlsx"] as const)("imports an actual %s file, maps rows and exports named QR files", async format => {
    const user = userEvent.setup();
    render(<SpreadsheetQrTool />);
    const bytes = await readFile(resolve(process.cwd(), `public/samples/products.${format}`));
    const file = new NodeFile([bytes], `products.${format}`);
    fireEvent.change(screen.getByLabelText("Choose CSV or Excel file"), { target: { files: [file] } });
    await screen.findByText(/Loaded \/ products\.(csv|xlsx)/);
    expect(screen.getByLabelText("QR content column")).toHaveValue("1");
    expect(screen.getByLabelText("File name (optional)")).toHaveValue("0");
    await user.click(screen.getByRole("button", { name: "Continue to QR options" }));
    await user.selectOptions(screen.getByLabelText("Size"), "256");
    await user.click(screen.getByRole("button", { name: "Generate 3 QR codes" }));
    await screen.findByRole("img", { name: "QR code for product-a.png" });
    await user.click(screen.getByRole("button", { name: "Download 3 codes · ZIP" }));
    await verifyArchive({
      "product-a.png": "https://example.com/a",
      "product-b.png": "https://example.com/b",
      "product-c.png": "https://example.com/c",
    }, 256);
  });

  it("uploads a single-column CSV and uses safe row-number filenames", async () => {
    const user = userEvent.setup();
    render(<SpreadsheetQrTool />);
    const file = new NodeFile(["content\n00123\nhttps://example.com/private\n"], "one-column.csv");
    fireEvent.change(screen.getByLabelText("Choose CSV or Excel file"), { target: { files: [file] } });
    await screen.findByText(/Loaded \/ one-column.csv/);
    expect(screen.getByLabelText("File name (optional)")).toHaveValue("-1");
    await user.click(screen.getByRole("button", { name: "Continue to QR options" }));
    await user.selectOptions(screen.getByLabelText("Size"), "256");
    await user.click(screen.getByRole("button", { name: "Generate 2 QR codes" }));
    await screen.findByRole("img", { name: "QR code for qr-001.png" });
    await user.click(screen.getByRole("button", { name: "Download 2 codes · ZIP" }));
    await verifyArchive({ "qr-001.png": "00123", "qr-002.png": "https://example.com/private" }, 256);
  });

  it("invalidates a generated contact QR when contact fields change, so downloads cannot reuse old data", async () => {
    const user = userEvent.setup();
    render(<VCardWorkspace />);
    await user.type(screen.getByLabelText("First name"), "Ada");
    await user.type(screen.getByLabelText("Last name"), "Lovelace");
    await user.selectOptions(screen.getByLabelText("Size"), "256");
    await user.click(screen.getByRole("button", { name: "Generate QR code" }));
    await screen.findByRole("img", { name: "QR code for ada-lovelace.png" });
    fireEvent.change(screen.getByLabelText("First name"), { target: { value: "Grace" } });
    expect(screen.queryByRole("img", { name: "QR code for ada-lovelace.png" })).not.toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText("Size"), "256");
    await user.click(screen.getByRole("button", { name: "Download PNG" }));
    await screen.findByRole("img", { name: "QR code for grace-lovelace.png" });
    const pngDownload = downloads.find(download => download.filename === "grace-lovelace.png")!;
    expect(pngDownload).toBeDefined();
    const png = PNG.sync.read(Buffer.from(await blobs.get(pngDownload.url)!.arrayBuffer()));
    const payload = jsQR(Uint8ClampedArray.from(png.data), png.width, png.height)?.data;
    expect(payload).toContain("FN:Grace Lovelace");
    expect(payload).not.toContain("FN:Ada Lovelace");
  });
});

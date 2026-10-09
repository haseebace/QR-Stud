// @vitest-environment jsdom

import { createElement, type ImgHTMLAttributes } from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BulkQrTool } from "@/components/tools/bulk-qr-tool";
import { runBatch } from "@/lib/qr/run-batch";
import { defaultSettings, type BatchResult } from "@/lib/qr/types";

vi.mock("@/lib/qr/run-batch", () => ({ runBatch: vi.fn() }));
vi.mock("next/image", () => ({
  default: ({ src, alt, width, height, className }: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string | { src: string } }) =>
    createElement("img", { src: typeof src === "string" ? src : src.src, alt, width, height, className }),
}));

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: Error) => void;
  const promise = new Promise<T>((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}

function result(names = ["product-a.png", "product-b.png"]): BatchResult {
  return { zip: new ArrayBuffer(2), previews: names.map(filename => ({ filename, png: new ArrayBuffer(1) })), count: names.length, errors: [] };
}

const run = vi.mocked(runBatch);
const createUrl = vi.fn<(blob: Blob) => string>();
const revokeUrl = vi.fn();

beforeEach(() => {
  run.mockReset();
  let index = 0;
  createUrl.mockReset().mockImplementation(() => `blob:qr-${++index}`);
  revokeUrl.mockReset();
  vi.stubGlobal("URL", class extends URL {
    static createObjectURL = createUrl;
    static revokeObjectURL = revokeUrl;
  });
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("BulkQrTool interaction", () => {
  it("disables generation and downloads for blank input and restores the example", async () => {
    const user = userEvent.setup();
    render(<BulkQrTool />);
    const input = screen.getByRole("textbox", { name: "One URL or text value per line" });
    expect(input).toHaveValue("");
    expect(screen.getByRole("button", { name: "Generate 0 QR codes" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Download this PNG" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Download 0 codes · ZIP" })).toBeDisabled();
    expect(screen.getByText("No items to preview yet")).toBeInTheDocument();
    expect(screen.queryByText(/sample items/i)).not.toBeInTheDocument();
    await user.clear(input);
    await user.type(input, "  \n\n ");
    expect(screen.getByRole("button", { name: "Generate 0 QR codes" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Download this PNG" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Download 0 codes · ZIP" })).toBeDisabled();
    expect(run).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Try an example list" }));
    expect(screen.getByRole("button", { name: "Generate 3 QR codes" })).toBeEnabled();
    expect(input).toHaveValue("https://example.com/product-a\nhttps://example.com/product-b\nhttps://example.com/product-c");
  });

  it("passes trimmed rows and the real duplicate toggle to generation", async () => {
    const user = userEvent.setup();
    run.mockResolvedValue(result(["a.png", "b.png"]));
    render(<BulkQrTool />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "  https://example.com/a  \n\nhttps://example.com/a\n https://example.com/b " } });
    await user.click(screen.getByRole("button", { name: "Generate 2 QR codes" }));
    expect(run.mock.calls[0][0]).toEqual([
      { row: 1, content: "https://example.com/a", filename: "a.png" },
      { row: 4, content: "https://example.com/b", filename: "b.png" },
    ]);
    expect(run.mock.calls[0][1]).toEqual(defaultSettings);
    await user.click(screen.getByRole("checkbox", { name: "Remove duplicate values" }));
    await user.click(screen.getByRole("button", { name: "Generate 3 QR codes" }));
    expect(run.mock.calls[1][0].map(row => row.filename)).toEqual(["a.png", "a-2.png", "b.png"]);
  });

  it("shows deferred progress, selectable generated previews, and named PNG/ZIP downloads", async () => {
    const user = userEvent.setup();
    const pending = deferred<BatchResult>();
    run.mockReturnValue(pending.promise);
    const downloaded: { href: string; name: string }[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) { downloaded.push({ href: this.href, name: this.download }); });
    render(<BulkQrTool />);
    await user.click(screen.getByRole("button", { name: "Try an example list" }));
    await user.click(screen.getByRole("button", { name: "Generate 3 QR codes" }));
    expect(screen.getByRole("button", { name: "Download this PNG" })).toBeDisabled();
    act(() => run.mock.calls[0][3](65, "Creating ZIP"));
    expect(screen.getByRole("status")).toHaveTextContent("Creating ZIP · 65%");
    expect(screen.getByRole("progressbar", { name: "Batch generation progress" })).toHaveAttribute("value", "65");
    await act(async () => pending.resolve(result()));
    expect(screen.getByText("2 generated codes · Check one before printing")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "QR code for product-a.png" })).toHaveAttribute("src", "blob:qr-2");
    await user.click(screen.getByRole("button", { name: "Preview product-b.png" }));
    expect(screen.getByRole("img", { name: "QR code for product-b.png" })).toHaveAttribute("src", "blob:qr-3");
    await user.click(screen.getByRole("button", { name: "Download this PNG" }));
    await user.click(screen.getByRole("button", { name: "Download 2 codes · ZIP" }));
    expect(downloaded).toEqual([{ href: "blob:qr-3", name: "product-b.png" }, { href: "blob:qr-1", name: "qr-stud-batch.zip" }]);
    expect(run).toHaveBeenCalledTimes(1);
    expect(createUrl.mock.calls.map(([blob]) => blob.type)).toEqual(["application/zip", "image/png", "image/png"]);
  });

  it("generates locally when download is requested before generation", async () => {
    const user = userEvent.setup();
    const pending = deferred<BatchResult>();
    run.mockReturnValue(pending.promise);
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    render(<BulkQrTool />);
    await user.click(screen.getByRole("button", { name: "Try an example list" }));
    await user.click(screen.getByRole("button", { name: "Download 3 codes · ZIP" }));
    expect(click).not.toHaveBeenCalled();
    await act(async () => pending.resolve(result()));
    expect(click).toHaveBeenCalledTimes(1);
    expect(click.mock.instances[0]).toHaveAttribute("download", "qr-stud-batch.zip");
  });

  it.each(["Size", "Margin", "Error correction", "Foreground", "Background"])("changing %s releases and invalidates old results", async label => {
    const user = userEvent.setup();
    run.mockResolvedValue(result());
    render(<BulkQrTool />);
    await user.click(screen.getByRole("button", { name: "Try an example list" }));
    await user.click(screen.getByRole("button", { name: "Generate 3 QR codes" }));
    await screen.findByRole("img", { name: "QR code for product-a.png" });
    const updates = { Size: "256", Margin: "2", "Error correction": "H", Foreground: "#112233", Background: "#eeeeee" };
    const value = updates[label as keyof typeof updates];
    const field = screen.getByLabelText(label);
    if (label === "Foreground" || label === "Background") fireEvent.change(field, { target: { value } });
    else await user.selectOptions(field, value);
    expect(screen.queryByRole("img", { name: "QR code for product-a.png" })).not.toBeInTheDocument();
    expect(screen.getByText("Preview area · Generate a batch to inspect real codes")).toBeInTheDocument();
    expect(revokeUrl.mock.calls.flat()).toEqual(["blob:qr-1", "blob:qr-2", "blob:qr-3"]);
    await user.click(screen.getByRole("button", { name: "Generate 3 QR codes" }));
    expect(field).toHaveValue(value);
    const key = { Size: "size", Margin: "margin", "Error correction": "correction", Foreground: "foreground", Background: "background" }[label];
    expect(run.mock.calls[1][1]).toHaveProperty(key!, label === "Size" || label === "Margin" ? Number(value) : value);
  });

  it("cancels pending work, preserves input/settings, and ignores late results/progress", async () => {
    const user = userEvent.setup();
    const pending = deferred<BatchResult>();
    run.mockReturnValue(pending.promise);
    render(<BulkQrTool />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "my private text" } });
    await user.selectOptions(screen.getByLabelText("Size"), "256");
    await user.click(screen.getByRole("button", { name: "Generate 1 QR codes" }));
    const signal = run.mock.calls[0][2];
    await user.click(screen.getByRole("button", { name: "Cancel generation" }));
    expect(signal.aborted).toBe(true);
    expect(screen.getByRole("status")).toHaveTextContent("Generation cancelled. Your input and settings are preserved.");
    expect(screen.getByRole("textbox")).toHaveValue("my private text");
    expect(screen.getByLabelText("Size")).toHaveValue("256");
    act(() => run.mock.calls[0][3](100, "Done"));
    await act(async () => pending.resolve(result()));
    expect(createUrl).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Generation cancelled.");
    expect(screen.getByRole("button", { name: "Generate 1 QR codes" })).toBeEnabled();
  });

  it("shows per-row failures alongside successful results and exposes fatal errors", async () => {
    const user = userEvent.setup();
    run.mockResolvedValueOnce({ ...result(["product-a.png"]), errors: [{ row: 2, message: "Content too long for a QR code" }] }).mockRejectedValueOnce(new Error("Worker unavailable"));
    render(<BulkQrTool />);
    await user.click(screen.getByRole("button", { name: "Try an example list" }));
    await user.click(screen.getByRole("button", { name: "Generate 3 QR codes" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Row 2: Content too long for a QR code");
    expect(screen.getByRole("img", { name: "QR code for product-a.png" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Generate 3 QR codes" }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Worker unavailable"));
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("editing input aborts the old batch and ignores its late completion", async () => {
    const user = userEvent.setup();
    const pending = deferred<BatchResult>();
    run.mockReturnValue(pending.promise);
    render(<BulkQrTool />);
    await user.click(screen.getByRole("button", { name: "Try an example list" }));
    await user.click(screen.getByRole("button", { name: "Generate 3 QR codes" }));
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "replacement payload" } });
    expect(run.mock.calls[0][2].aborted).toBe(true);
    await act(async () => pending.resolve(result()));
    expect(createUrl).not.toHaveBeenCalled();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveValue("replacement payload");
    expect(screen.getByRole("button", { name: "Generate 1 QR codes" })).toBeEnabled();
  });

  it("does not download after generation fails", async () => {
    const user = userEvent.setup();
    run.mockRejectedValue(new Error("Unable to create PNGs"));
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    render(<BulkQrTool />);
    await user.click(screen.getByRole("button", { name: "Try an example list" }));
    await user.click(screen.getByRole("button", { name: "Download this PNG" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Unable to create PNGs");
    expect(click).not.toHaveBeenCalled();
    expect(createUrl).not.toHaveBeenCalled();
  });

  it("supports roving keyboard tabs with arrows, Home and End", async () => {
    const user = userEvent.setup();
    render(<BulkQrTool />);
    const paste = screen.getByRole("tab", { name: "Paste a list" });
    const upload = screen.getByRole("tab", { name: "Upload a file" });
    await user.tab();
    expect(paste).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(upload).toHaveFocus();
    expect(upload).toHaveAttribute("aria-selected", "true");
    expect(paste).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("tabpanel")).toHaveAccessibleName("Upload a file");
    await user.keyboard("{Home}");
    expect(paste).toHaveFocus();
    await user.keyboard("{End}");
    expect(upload).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(paste).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveAccessibleName("Paste a list");
    await user.tab();
    expect(screen.getByRole("textbox")).toHaveFocus();
  });

  it("aborts and releases resources on unmount", async () => {
    const user = userEvent.setup();
    run.mockResolvedValue(result());
    const { unmount } = render(<BulkQrTool inputRows={[{ row: 1, name: "custom", content: "payload" }]} />);
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try an example list" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Generate 1 QR codes" }));
    await screen.findByRole("img", { name: "QR code for product-a.png" });
    unmount();
    expect(run.mock.calls[0][2].aborted).toBe(true);
    expect(revokeUrl).toHaveBeenCalledTimes(3);
  });
});

// @vitest-environment jsdom

import { createElement, type ImgHTMLAttributes } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FileImport } from "@/components/tools/file-import";
import { importFile, type InputSheet } from "@/lib/qr/import-file";

vi.mock("@/lib/qr/import-file", async importOriginal => ({
  ...await importOriginal<typeof import("@/lib/qr/import-file")>(), importFile: vi.fn(),
}));
vi.mock("next/image", () => ({
  default: ({ src, alt, width, height }: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string | { src: string } }) =>
    createElement("img", { src: typeof src === "string" ? src : src.src, alt, width, height }),
}));

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: Error) => void;
  const promise = new Promise<T>((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}

const readFile = vi.mocked(importFile);
const sheets: InputSheet[] = [
  { name: "Products", headers: ["name", "url", "description"], rows: [[" Alpha ", " https://example.com/alpha ", " First item "], ["", "", " Second item "]] },
  { name: "Contacts", headers: ["content", "name"], rows: [[" hello ", " Grace "]] },
];

function dropZone() {
  return screen.getByLabelText("Choose CSV or Excel file").parentElement!;
}

beforeEach(() => readFile.mockReset());

describe("FileImport interactions", () => {
  it("starts empty and maps the sample workbook only after explicit opt-in", async () => {
    const user = userEvent.setup();
    const onContinue = vi.fn();
    render(<FileImport onContinue={onContinue} />);
    expect(screen.getByText("No file loaded yet · 0 data rows")).toBeInTheDocument();
    expect(screen.getByText("No worksheet loaded yet. Choose a file or try the sample workbook to map your QR content.")).toBeInTheDocument();
    expect(screen.getByLabelText("Worksheet")).toBeDisabled();
    expect(screen.getByLabelText("QR content column")).toBeDisabled();
    expect(screen.getByLabelText("File name (optional)")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Continue to QR options" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Try sample workbook" }));
    expect(screen.getByText("Illustrative sample / products.xlsx · 3 data rows")).toBeInTheDocument();
    expect(screen.getByLabelText("QR content column")).toHaveValue("1");
    await user.click(screen.getByRole("button", { name: "Continue to QR options" }));
    expect(onContinue).toHaveBeenCalledWith([
      { row: 2, name: "Product A", content: "https://example.com/a" },
      { row: 3, name: "Product B", content: "https://example.com/b" },
      { row: 4, name: "Product C", content: "https://example.com/c" },
    ]);
    expect(readFile).not.toHaveBeenCalled();
  });

  it("loads through the file input, resets old mappings, and trims mapped values", async () => {
    const user = userEvent.setup();
    const onContinue = vi.fn();
    const onReset = vi.fn();
    const pending = deferred<InputSheet[]>();
    readFile.mockReturnValue(pending.promise);
    render(<FileImport onContinue={onContinue} onReset={onReset} />);
    const input = screen.getByLabelText("Choose CSV or Excel file");
    const file = new File(["test fixture"], "inventory.xlsx");
    await user.upload(input, file);
    expect(readFile).toHaveBeenCalledWith(file);
    expect(onReset).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("heading", { name: "Reading your file…" })).toBeInTheDocument();
    for (const name of ["Choose file", "Try sample workbook", "Continue to QR options", "Replace file"]) expect(screen.getByRole("button", { name })).toBeDisabled();
    await act(async () => pending.resolve(sheets));
    expect(screen.getByText("Loaded / inventory.xlsx · 2 data rows")).toBeInTheDocument();
    expect(input).toHaveValue("");
    await user.click(screen.getByRole("button", { name: "Continue to QR options" }));
    expect(onContinue).toHaveBeenCalledWith([
      { row: 2, name: "Alpha", content: "https://example.com/alpha" },
      { row: 3, name: "qr-002", content: "" },
    ]);
  });

  it("updates content/name mapping and resets column selections on worksheet changes", async () => {
    const user = userEvent.setup();
    const onContinue = vi.fn();
    const onReset = vi.fn();
    readFile.mockResolvedValue(sheets);
    render(<FileImport compact onContinue={onContinue} onReset={onReset} />);
    await user.upload(screen.getByLabelText("Choose CSV or Excel file"), new File(["fixture"], "mapping.xlsx"));
    await screen.findByText("Loaded / mapping.xlsx · 2 data rows");
    await user.selectOptions(screen.getByLabelText("QR content column"), "2");
    await user.selectOptions(screen.getByLabelText("File name (optional)"), "-1");
    await user.click(screen.getByRole("button", { name: "Use these rows" }));
    expect(onContinue).toHaveBeenLastCalledWith([
      { row: 2, name: "qr-001", content: "First item" },
      { row: 3, name: "qr-002", content: "Second item" },
    ]);
    await user.selectOptions(screen.getByLabelText("Worksheet"), "1");
    expect(screen.getByLabelText("QR content column")).toHaveValue("0");
    expect(screen.getByLabelText("File name (optional)")).toHaveValue("-1");
    expect(screen.getByText("Loaded / mapping.xlsx · 1 data rows")).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText("File name (optional)"), "1");
    await user.click(screen.getByRole("button", { name: "Use these rows" }));
    expect(onContinue).toHaveBeenLastCalledWith([{ row: 2, name: "Grace", content: "hello" }]);
    expect(onReset).toHaveBeenCalledTimes(5);
  });

  it("accepts drag-and-drop files and returns to the sample after import", async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();
    readFile.mockResolvedValue(sheets);
    render(<FileImport onContinue={vi.fn()} onReset={onReset} />);
    const file = new File(["fixture"], "dropped.csv");
    const drag = new Event("dragover", { bubbles: true, cancelable: true });
    fireEvent(dropZone(), drag);
    expect(drag.defaultPrevented).toBe(true);
    fireEvent.drop(dropZone(), { dataTransfer: { files: [file] } });
    await screen.findByText("Loaded / dropped.csv · 2 data rows");
    expect(readFile).toHaveBeenCalledWith(file);
    await user.click(screen.getByRole("button", { name: "Try sample workbook" }));
    expect(screen.getByText("Illustrative sample / products.xlsx · 3 data rows")).toBeInTheDocument();
    expect(screen.getByLabelText("QR content column")).toHaveValue("1");
    expect(screen.getByLabelText("File name (optional)")).toHaveValue("0");
    expect(onReset).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["old.xls", "Choose a .csv or .xlsx file. Legacy .xls files are not supported."],
    ["broken.csv", "The CSV contains malformed rows. Check quotes and delimiters, then try again."],
  ])("announces import errors for %s and recovers from busy state", async (name, message) => {
    readFile.mockRejectedValueOnce(new Error(message)).mockResolvedValueOnce(sheets);
    render(<FileImport onContinue={vi.fn()} />);
    expect(screen.getByLabelText("Choose CSV or Excel file")).toHaveAttribute("accept", ".csv,.xlsx");
    fireEvent.drop(dropZone(), { dataTransfer: { files: [new File(["invalid"], name)] } });
    expect(await screen.findByRole("alert")).toHaveTextContent(message);
    expect(screen.getByRole("button", { name: "Choose file" })).toBeEnabled();
    fireEvent.drop(dropZone(), { dataTransfer: { files: [new File(["valid"], "recovery.csv")] } });
    await screen.findByText("Loaded / recovery.csv · 2 data rows");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("disables continue if the mapped column contains only empty values", async () => {
    const user = userEvent.setup();
    const onContinue = vi.fn();
    readFile.mockResolvedValue([{ name: "Empty", headers: ["name", "content"], rows: [["named", "   "]] }]);
    render(<FileImport onContinue={onContinue} />);
    await user.upload(screen.getByLabelText("Choose CSV or Excel file"), new File(["fixture"], "empty.csv"));
    await screen.findByText("Loaded / empty.csv · 1 data rows");
    expect(screen.getByRole("button", { name: "Continue to QR options" })).toBeDisabled();
    expect(screen.getByText("ROW 01 / SKIPPED")).toBeInTheDocument();
    expect(onContinue).not.toHaveBeenCalled();
  });

  it("ignores stale successful imports while the latest dropped file is still busy", async () => {
    const first = deferred<InputSheet[]>();
    const latest = deferred<InputSheet[]>();
    readFile.mockReturnValueOnce(first.promise).mockReturnValueOnce(latest.promise);
    render(<FileImport onContinue={vi.fn()} />);
    fireEvent.drop(dropZone(), { dataTransfer: { files: [new File(["first"], "first.csv")] } });
    fireEvent.drop(dropZone(), { dataTransfer: { files: [new File(["latest"], "latest.xlsx")] } });
    await act(async () => first.resolve(sheets));
    expect(screen.queryByText(/Loaded \/ first.csv/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue to QR options" })).toBeDisabled();
    expect(screen.getByRole("heading", { name: "Reading your file…" })).toBeInTheDocument();
    await act(async () => latest.resolve([sheets[1]]));
    expect(screen.getByText("Loaded / latest.xlsx · 1 data rows")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue to QR options" })).toBeEnabled();
  });

  it("ignores a stale failure after a newer import completes", async () => {
    const first = deferred<InputSheet[]>();
    const latest = deferred<InputSheet[]>();
    readFile.mockReturnValueOnce(first.promise).mockReturnValueOnce(latest.promise);
    render(<FileImport onContinue={vi.fn()} />);
    fireEvent.drop(dropZone(), { dataTransfer: { files: [new File(["first"], "first.csv")] } });
    fireEvent.drop(dropZone(), { dataTransfer: { files: [new File(["latest"], "latest.xlsx")] } });
    await act(async () => latest.resolve([sheets[1]]));
    await act(async () => first.reject(new Error("Outdated import failed")));
    expect(screen.getByText("Loaded / latest.xlsx · 1 data rows")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue to QR options" })).toBeEnabled();
  });
});

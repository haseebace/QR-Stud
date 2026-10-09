import { afterEach, describe, expect, it, vi } from "vitest";
import { importFile } from "@/lib/qr/import-file";
import { prepareRows, validateSettings } from "@/lib/qr/input";
import { defaultSettings, type QrSettings } from "@/lib/qr/types";

afterEach(() => vi.unstubAllGlobals());

describe("real local CSV import boundaries", () => {
  it.each([
    ["empty", ""],
    ["whitespace only", " \r\n\t\r\n"],
    ["BOM only", "\uFEFF"],
    ["headers only", "name,url\r\n"],
  ])("rejects a %s CSV without data", async (_label, contents) => {
    await expect(importFile(new File([contents], "empty.csv"))).rejects.toThrow();
  });

  it("strips the BOM, handles CRLF/escaped quotes and preserves quoted multiline data", async () => {
    const csv = '\uFEFFname,content\r\n"Product, A","Line one\r\nLine two with ""quotes"""\r\n\r\nB,00123\r\n';
    const sheets = await importFile(new File([csv], "INPUT.CSV"));
    expect(sheets).toEqual([{
      name: "CSV", headers: ["name", "content"],
      rows: [["Product, A", 'Line one\r\nLine two with "quotes"'], ["B", "00123"]],
    }]);
  });

  it("accepts a valid single-column CSV when no filename column is provided", async () => {
    const sheets = await importFile(new File(["content\nhttps://example.com/a\n00123\n"], "one-column.csv"));
    expect(sheets).toEqual([{
      name: "CSV", headers: ["content"], rows: [["https://example.com/a"], ["00123"]],
    }]);
  });

  it.each([
    ["unterminated quote", 'name,content\nA,"never closed'],
    ["characters after closing quote", 'name,content\nA,"closed"garbage'],
  ])("rejects malformed CSV with %s", async (_label, contents) => {
    await expect(importFile(new File([contents], "malformed.csv"))).rejects.toThrow("malformed rows");
  });

  it("keeps formula-like text, URLs and HTML inert and makes no network requests", async () => {
    const fetchSpy = vi.fn(() => { throw new Error("CSV import must stay local"); });
    const xhrSpy = vi.fn(function () { throw new Error("CSV import must stay local"); });
    vi.stubGlobal("fetch", fetchSpy);
    vi.stubGlobal("XMLHttpRequest", xhrSpy);
    const payloads = [
      '=HYPERLINK("https://example.com/private?token=local","click")',
      "+1+1", "-1+1", "@SUM(A1:A2)",
      "https://example.com/private?token=local",
      '<img src="https://example.com/tracker" onerror="alert(1)">',
    ];
    const csv = ["name,content", ...payloads.map((value, i) => `row-${i + 1},"${value.replaceAll('"', '""')}"`)].join("\n");
    const [sheet] = await importFile(new File([csv], "untrusted.csv"));
    expect(sheet.rows.map(row => row[1])).toEqual(payloads);
    const prepared = prepareRows(sheet.rows.map(([name, content], i) => ({ name, content, row: i + 2 })), false);
    expect(prepared.map(row => row.content)).toEqual(payloads);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(xhrSpy).not.toHaveBeenCalled();
  });
});

describe("QR settings boundaries", () => {
  it.each(["L", "M", "Q", "H"] as const)("accepts error correction %s with six-digit mixed-case colours", correction => {
    expect(() => validateSettings({ ...defaultSettings, correction, foreground: "#aB12Ef", background: "#FfFfFf" })).not.toThrow();
  });

  it.each([
    { size: 128, margin: 0 },
    { size: 128, margin: 16 },
    { size: 1024, margin: 0 },
    { size: 1024, margin: 16 },
  ])("accepts inclusive size/margin limits $size/$margin", limits => {
    expect(() => validateSettings({ ...defaultSettings, ...limits })).not.toThrow();
  });

  it.each([0, 127, 1025, 128.5, NaN, Infinity, -Infinity])("rejects invalid size %s", size => {
    expect(() => validateSettings({ ...defaultSettings, size })).toThrow("between 128 and 1024");
  });

  it.each([-1, 17, 0.5, NaN, Infinity, -Infinity])("rejects invalid margin %s", margin => {
    expect(() => validateSettings({ ...defaultSettings, margin })).toThrow("between 0 and 16");
  });

  it.each(["l", "m", "", "X", "HIGH", undefined])("rejects invalid error correction %s", correction => {
    const settings = { ...defaultSettings, correction } as unknown as QrSettings;
    expect(() => validateSettings(settings)).toThrow("valid error-correction level");
  });

  it.each([
    { foreground: "#fff" },
    { foreground: "#12345678" },
    { foreground: "123456" },
    { foreground: "#12345g" },
    { foreground: " #123456" },
    { background: "#123456 " },
    { background: "transparent" },
    { background: "rgb(255,255,255)" },
    { background: "url(https://example.com/tracker)" },
    { background: "" },
  ])("rejects malformed colour settings %j", colours => {
    expect(() => validateSettings({ ...defaultSettings, ...colours })).toThrow("six-digit hexadecimal colours");
  });

  it("rejects identical colours regardless of case", () => {
    expect(() => validateSettings({ ...defaultSettings, foreground: "#aBcDeF", background: "#AbCdEf" }))
      .toThrow("different foreground and background colours");
  });
});

describe("untrusted filename collisions", () => {
  it("resolves mixed Windows/POSIX paths, case and pre-existing suffixes without overwriting", () => {
    const names = ["C:\\secret\\Item.PNG", "../../item.png", "ITEM.PNG", "item-2.png", "../../../item-2.png"];
    const source = names.map((name, i) => ({ name, content: `payload-${i}`, row: i + 1 }));
    const prepared = prepareRows(source, false);
    expect(prepared.map(row => row.filename)).toEqual([
      "item.png", "item-2.png", "item-3.png", "item-2-2.png", "item-2-3.png",
    ]);
    expect(prepareRows(source, false)).toEqual(prepared);
    expect(new Set(prepared.map(row => row.filename)).size).toBe(source.length);
    expect(prepared.every(row => /^[^/\\\u0000-\u001f]+\.png$/.test(row.filename))).toBe(true);
    expect(prepared.map(row => row.content)).toEqual(source.map(row => row.content));
  });

  it("handles reserved device names with extensions and control-character collisions", () => {
    const names = ["LPT9.png", "lpt9", "..\\NUL.txt", "NUL.txt", "a\u0000b", "a\u001fb", "a_b"];
    expect(prepareRows(names.map((name, i) => ({ name, content: String(i), row: i + 1 })), false)
      .map(row => row.filename)).toEqual([
        "_lpt9.png", "_lpt9-2.png", "_nul.txt.png", "_nul.txt-2.png", "a_b.png", "a_b-2.png", "a_b-3.png",
      ]);
  });

  it("disambiguates names that collide after the length limit", () => {
    const common = "a".repeat(96);
    const names = [`${common}first`, `${common}second`, common];
    const filenames = prepareRows(names.map((name, i) => ({ name, content: String(i), row: i + 1 })), false)
      .map(row => row.filename);
    expect(filenames).toEqual([`${common}.png`, `${common}-2.png`, `${common}-3.png`]);
    expect(new Set(filenames).size).toBe(3);
  });

  it("uses safe row-based names for path-only inputs, even when row numbers collide", () => {
    const names = ["../..", "\\..\\", "/", "..."];
    expect(prepareRows(names.map((name, i) => ({ name, content: String(i), row: 7 })), false)
      .map(row => row.filename)).toEqual(["qr-007.png", "qr-007-2.png", "qr-007-3.png", "qr-007-4.png"]);
  });
});

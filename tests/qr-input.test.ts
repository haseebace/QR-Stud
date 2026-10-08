import { describe, expect, it } from "vitest";
import { readFile } from "node:fs/promises";
import { filenameBase, parsePaste, prepareRows, validateSettings } from "../lib/qr/input";
import { importFile, sheetFromCells } from "../lib/qr/import-file";
import { defaultSettings } from "../lib/qr/types";

describe("local input preparation", () => {
  it("trims lines, skips blanks and preserves original row numbers", () => {
    expect(parsePaste(" hello \r\n \r\nworld")).toEqual([{ content: "hello", row: 1 }, { content: "world", row: 3 }]);
  });
  it("de-duplicates only when selected and never overwrites filenames", () => {
    const rows = [{ content: "a", name: "Product A", row: 1 }, { content: "a", name: "Product A", row: 2 }, { content: "b", name: "product-a", row: 3 }];
    expect(prepareRows(rows, true).map(r => r.filename)).toEqual(["product-a.png", "product-a-2.png"]);
    expect(prepareRows(rows, false)).toHaveLength(3);
  });
  it("handles collisions with names that already contain a suffix", () => {
    const rows = ["x", "x", "x-2", "x"].map((name, i) => ({ name, content: String(i), row: i + 1 }));
    expect(new Set(prepareRows(rows, false).map(r => r.filename)).size).toBe(4);
  });
  it("removes paths, reserved names, controls and empty basenames", () => {
    expect(filenameBase("../../folder/label.png", 1)).toBe("label");
    expect(filenameBase("CON", 1)).toBe("_con");
    expect(filenameBase("..", 7)).toBe("qr-007");
    expect(filenameBase("a\u0000b", 1)).toBe("a_b");
    expect(filenameBase("a".repeat(200), 1)).toHaveLength(96);
  });
  it("sanitizes URL-derived names and resolves collisions deterministically", () => {
    const rows = [
      { content: "https://example.com/catalog/a%20item?ref=one", row: 4 },
      { content: "https://example.com/catalog/a%20item?ref=two", row: 5 },
      { content: "https://example.com/catalog/a%20item.png", row: 6 },
    ];
    expect(prepareRows(rows, false).map(row => row.filename)).toEqual([
      "a-item.png",
      "a-item-2.png",
      "a-item-3.png",
    ]);
  });
  it("infers local filenames from URLs without fetching them", () => {
    expect(prepareRows(parsePaste("https://example.com/product-a"), true)[0].filename).toBe("product-a.png");
    expect(prepareRows(parsePaste("javascript:alert(1)"), true)[0].filename).toBe("qr-001.png");
  });
  it("rejects unsafe settings before allocating a canvas", () => {
    expect(() => validateSettings(defaultSettings)).not.toThrow();
    expect(() => validateSettings({ ...defaultSettings, size: 8000 })).toThrow();
    expect(() => validateSettings({ ...defaultSettings, foreground: "#FFFFFF" })).toThrow();
  });
  it("normalizes duplicate headers and retains leading-zero text", () => {
    const sheet = sheetFromCells("Data", [["id", "id", ""], ["00123", "=1+1", 0]]);
    expect(sheet.headers).toEqual(["id", "id (2)", "Column 3"]);
    expect(sheet.rows[0]).toEqual(["00123", "=1+1", "0"]);
  });
  it("parses quoted CSV locally and rejects legacy files", async () => {
    const [sheet] = await importFile(new File(['name,url\n"Product, A",https://example.com/a'], "list.csv"));
    expect(sheet.rows[0][0]).toBe("Product, A");
    await expect(importFile(new File([""], "legacy.xls"))).rejects.toThrow(".xls");
  });
  it("imports the provided XLSX sample with headers and cell values intact", async () => {
    const bytes = await readFile(new URL("../public/samples/products.xlsx", import.meta.url));
    const sheets = await importFile(new File([bytes], "products.xlsx"));

    expect(sheets).toHaveLength(1);
    expect(sheets[0]).toMatchObject({
      name: "Products",
      headers: ["product_name", "url"],
      rows: [
        ["Product A", "https://example.com/a"],
        ["Product B", "https://example.com/b"],
        ["Product C", "https://example.com/c"],
      ],
    });
  });
});

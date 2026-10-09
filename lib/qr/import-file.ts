export interface InputSheet { name: string; headers: string[]; rows: string[][] }
export const sampleSheet: InputSheet = {
  name: "Products", headers: ["product_name", "url"],
  rows: [["Product A", "https://example.com/a"], ["Product B", "https://example.com/b"], ["Product C", "https://example.com/c"]],
};

export function sheetFromCells(name: string, cells: unknown[][]): InputSheet {
  const text = (v: unknown) => v instanceof Date ? v.toISOString() : v == null ? "" : String(v);
  const width = Math.max(0, ...cells.map(r => r.length));
  if (!width || cells.length < 2) throw new Error("Include a header row and at least one data row.");
  const names = new Set<string>();
  const headers = Array.from({ length: width }, (_, i) => {
    const base = text(cells[0][i]).replace(/^\uFEFF/, "").trim() || `Column ${i + 1}`;
    let label = base, n = 2;
    while (names.has(label)) label = `${base} (${n++})`;
    names.add(label);
    return label;
  });
  return { name, headers, rows: cells.slice(1).map(r => Array.from({ length: width }, (_, i) => text(r[i]))) };
}

export async function importFile(file: File): Promise<InputSheet[]> {
  if (/\.csv$/i.test(file.name)) {
    const { default: Papa } = await import("papaparse");
    const result = Papa.parse<string[]>(await file.text(), { skipEmptyLines: "greedy", dynamicTyping: false });
    // A one-column CSV has no delimiter to detect; that advisory is not a
    // parsing failure. Continue rejecting broken quotes and other errors.
    const singleColumn = result.data.every(row => row.length === 1);
    if (result.errors.some(error => error.code !== "UndetectableDelimiter" || !singleColumn)) {
      throw new Error("The CSV contains malformed rows. Check quotes and delimiters, then try again.");
    }
    return [sheetFromCells("CSV", result.data)];
  }
  if (/\.xlsx$/i.test(file.name)) {
    const { default: readXlsxFile } = await import("read-excel-file/browser");
    const sheets = await readXlsxFile(file);
    return sheets.filter(s => s.data.length > 1).map(s => sheetFromCells(s.sheet, s.data));
  }
  throw new Error("Choose a .csv or .xlsx file. Legacy .xls files are not supported.");
}

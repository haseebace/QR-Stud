export interface QrRow { content: string; name?: string; row: number }
export interface QrSettings {
  size: number;
  margin: number;
  correction: "L" | "M" | "Q" | "H";
  foreground: string;
  background: string;
}
export const defaultSettings: QrSettings = { size: 512, margin: 4, correction: "M", foreground: "#252A27", background: "#FFFFFF" };
export interface PreparedRow extends QrRow { filename: string }
export interface BatchResult {
  zip: ArrayBuffer;
  previews: { filename: string; png: ArrayBuffer }[];
  errors: { row: number; message: string }[];
  count: number;
}
export type WorkerReply =
  | { type: "progress"; batchId: string; percent: number; stage: string }
  | { type: "row-error"; batchId: string; row: number; message: string }
  | { type: "complete"; batchId: string; result: BatchResult }
  | { type: "fatal"; batchId: string; message: string };
export interface WorkerStart { type: "start"; batchId: string; rows: PreparedRow[]; settings: QrSettings }

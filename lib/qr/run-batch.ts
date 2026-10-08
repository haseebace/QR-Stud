import type { BatchResult, PreparedRow, QrSettings, WorkerReply, WorkerStart } from "./types";

export async function runBatch(rows: PreparedRow[], settings: QrSettings, signal: AbortSignal, onProgress: (percent: number, stage: string) => void): Promise<BatchResult> {
  if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
  if (typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined" || typeof OffscreenCanvas.prototype.convertToBlob !== "function") {
    const { generateBatch } = await import("./generate");
    return generateBatch(rows, settings, { progress: onProgress, rowError: () => {} }, signal);
  }
  return new Promise((resolve, reject) => {
    const batchId = crypto.randomUUID();
    const worker = new Worker(new URL("../../workers/qr-generator.worker.ts", import.meta.url), { type: "module" });
    const dispose = () => { worker.terminate(); signal.removeEventListener("abort", abort); };
    const abort = () => { dispose(); reject(new DOMException("Cancelled", "AbortError")); };
    signal.addEventListener("abort", abort, { once: true });
    worker.onmessage = ({ data }: MessageEvent<WorkerReply>) => {
      if (data.batchId !== batchId || signal.aborted) return;
      if (data.type === "progress") onProgress(data.percent, data.stage);
      else if (data.type === "complete") { dispose(); resolve(data.result); }
      else if (data.type === "fatal") { dispose(); reject(new Error(data.message)); }
    };
    worker.onerror = () => { dispose(); reject(new Error("The generation worker could not start. Please reload and try again.")); };
    const message: WorkerStart = { type: "start", batchId, rows, settings };
    worker.postMessage(message);
  });
}

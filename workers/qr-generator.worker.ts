import { generateBatch } from "../lib/qr/generate";
import type { WorkerReply, WorkerStart } from "../lib/qr/types";

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<WorkerStart>) => void) | null;
  postMessage: (message: WorkerReply, transfer?: Transferable[]) => void;
};

scope.onmessage = async ({ data }) => {
  if (data.type !== "start") return;
  const { batchId, rows, settings } = data;
  try {
    const result = await generateBatch(rows, settings, {
      progress: (percent, stage) => scope.postMessage({ type: "progress", batchId, percent, stage }),
      rowError: (row, message) => scope.postMessage({ type: "row-error", batchId, row, message }),
    });
    // JSZip owns the buffers until compression finishes; transfer only now.
    scope.postMessage({ type: "complete", batchId, result }, [result.zip, ...result.previews.map(p => p.png)]);
  } catch (error) {
    scope.postMessage({ type: "fatal", batchId, message: error instanceof Error ? error.message : "Generation failed." });
  }
};

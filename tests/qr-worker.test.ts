import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { generateBatch } from "@/lib/qr/generate";
import { runBatch } from "@/lib/qr/run-batch";
import { defaultSettings, type BatchResult, type PreparedRow, type WorkerReply, type WorkerStart } from "@/lib/qr/types";

vi.mock("@/lib/qr/generate", () => ({ generateBatch: vi.fn() }));

const rows: PreparedRow[] = [{ content: "private payload", row: 7, filename: "private.png" }];
const output = (): BatchResult => ({
  zip: new ArrayBuffer(8), previews: [{ filename: "private.png", png: new ArrayBuffer(4) }],
  count: 1, errors: [{ row: 8, message: "Too long" }],
});

class FakeWorker {
  static instances: FakeWorker[] = [];
  onmessage: ((event: MessageEvent<WorkerReply>) => void) | null = null;
  onerror: ((event: Event) => void) | null = null;
  postMessage = vi.fn<(message: WorkerStart) => void>();
  terminate = vi.fn();
  constructor(public url: URL, public options: WorkerOptions) { FakeWorker.instances.push(this); }
  reply(data: WorkerReply) { this.onmessage?.({ data } as MessageEvent<WorkerReply>); }
  fail() { this.onerror?.(new Event("error")); }
  get start() { return this.postMessage.mock.calls[0][0]; }
}

// Capability detection only: these tests exercise the native worker boundary,
// not the PNG renderer (covered with real PNGs in qr-generation.test.ts).
class WorkerCanvas {
  async convertToBlob() { return new Blob(); }
}

beforeEach(() => {
  FakeWorker.instances = [];
  vi.mocked(generateBatch).mockReset();
  vi.stubGlobal("Worker", FakeWorker);
  vi.stubGlobal("OffscreenCanvas", WorkerCanvas);
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("runBatch native worker protocol", () => {
  it("posts the typed start message, forwards matching progress and terminates on completion", async () => {
    const controller = new AbortController();
    const add = vi.spyOn(controller.signal, "addEventListener");
    const remove = vi.spyOn(controller.signal, "removeEventListener");
    const progress = vi.fn();
    const pending = runBatch(rows, defaultSettings, controller.signal, progress);
    const worker = FakeWorker.instances[0];
    expect(FakeWorker.instances).toHaveLength(1);
    expect(worker.options).toEqual({ type: "module" });
    expect(worker.url.pathname).toMatch(/\/workers\/qr-generator\.worker\.ts$/);
    expect(worker.postMessage).toHaveBeenCalledExactlyOnceWith({
      type: "start", batchId: expect.any(String), rows, settings: defaultSettings,
    } satisfies WorkerStart);
    expect(worker.start.batchId).not.toBe("");
    expect(add).toHaveBeenCalledWith("abort", expect.any(Function), { once: true });

    worker.reply({ type: "progress", batchId: worker.start.batchId, percent: 75, stage: "Creating your ZIP" });
    expect(progress).toHaveBeenCalledExactlyOnceWith(75, "Creating your ZIP");
    worker.reply({ type: "row-error", batchId: worker.start.batchId, row: 8, message: "Too long" });
    expect(worker.terminate).not.toHaveBeenCalled();
    const result = output();
    worker.reply({ type: "complete", batchId: worker.start.batchId, result });
    await expect(pending).resolves.toEqual(result);
    expect(worker.terminate).toHaveBeenCalledTimes(1);
    expect(remove).toHaveBeenCalledExactlyOnceWith("abort", add.mock.calls[0][1]);
    controller.abort();
    expect(worker.terminate).toHaveBeenCalledTimes(1);
    expect(generateBatch).not.toHaveBeenCalled();
  });

  it("ignores progress, completion and fatal messages with a different batch ID", async () => {
    const progress = vi.fn();
    const pending = runBatch(rows, defaultSettings, new AbortController().signal, progress);
    const worker = FakeWorker.instances[0];
    const wrongId = `${worker.start.batchId}-obsolete`;
    worker.reply({ type: "progress", batchId: wrongId, percent: 100, stage: "Obsolete ZIP" });
    worker.reply({ type: "complete", batchId: wrongId, result: { ...output(), count: 99 } });
    worker.reply({ type: "fatal", batchId: wrongId, message: "Obsolete failure" });
    expect(progress).not.toHaveBeenCalled();
    expect(worker.terminate).not.toHaveBeenCalled();

    worker.reply({ type: "progress", batchId: worker.start.batchId, percent: 25, stage: "Generating" });
    worker.reply({ type: "complete", batchId: worker.start.batchId, result: output() });
    await expect(pending).resolves.toMatchObject({ count: 1 });
    expect(progress.mock.calls).toEqual([[25, "Generating"]]);
  });

  it.each(["fatal", "error"] as const)("rejects a worker %s and removes the abort listener", async kind => {
    const controller = new AbortController();
    const add = vi.spyOn(controller.signal, "addEventListener");
    const remove = vi.spyOn(controller.signal, "removeEventListener");
    const pending = runBatch(rows, defaultSettings, controller.signal, vi.fn());
    const worker = FakeWorker.instances[0];
    const rejection = expect(pending).rejects.toThrow(kind === "fatal" ? "Encoding failed" : "worker could not start");
    if (kind === "fatal") worker.reply({ type: "fatal", batchId: worker.start.batchId, message: "Encoding failed" });
    else worker.fail();
    await rejection;
    expect(worker.terminate).toHaveBeenCalledTimes(1);
    expect(remove).toHaveBeenCalledWith("abort", add.mock.calls[0][1]);
    controller.abort();
    expect(worker.terminate).toHaveBeenCalledTimes(1);
    expect(generateBatch).not.toHaveBeenCalled();
  });

  it("terminates on cancellation and ignores queued progress or completion", async () => {
    const controller = new AbortController();
    const add = vi.spyOn(controller.signal, "addEventListener");
    const remove = vi.spyOn(controller.signal, "removeEventListener");
    const progress = vi.fn();
    const pending = runBatch(rows, defaultSettings, controller.signal, progress);
    const worker = FakeWorker.instances[0];
    const rejection = expect(pending).rejects.toMatchObject({ name: "AbortError" });
    controller.abort();
    await rejection;
    worker.reply({ type: "progress", batchId: worker.start.batchId, percent: 100, stage: "Late ZIP" });
    worker.reply({ type: "complete", batchId: worker.start.batchId, result: output() });
    expect(progress).not.toHaveBeenCalled();
    expect(worker.terminate).toHaveBeenCalledTimes(1);
    expect(remove).toHaveBeenCalledWith("abort", add.mock.calls[0][1]);
  });

  it("rejects an already-aborted request before constructing a worker or running the fallback", async () => {
    const controller = new AbortController();
    controller.abort();
    await expect(runBatch(rows, defaultSettings, controller.signal, vi.fn())).rejects.toMatchObject({ name: "AbortError" });
    expect(FakeWorker.instances).toEqual([]);
    expect(generateBatch).not.toHaveBeenCalled();
  });

  it("starts a fresh worker and batch ID after cancellation", async () => {
    const first = new AbortController();
    const cancelled = runBatch(rows, defaultSettings, first.signal, vi.fn());
    const rejection = expect(cancelled).rejects.toMatchObject({ name: "AbortError" });
    first.abort();
    await rejection;

    const pending = runBatch(rows, defaultSettings, new AbortController().signal, vi.fn());
    const worker = FakeWorker.instances[1];
    expect(worker.start.batchId).not.toBe(FakeWorker.instances[0].start.batchId);
    worker.reply({ type: "complete", batchId: worker.start.batchId, result: output() });
    await expect(pending).resolves.toMatchObject({ count: 1 });
    expect(FakeWorker.instances.map(instance => instance.terminate.mock.calls.length)).toEqual([1, 1]);
  });
});

describe("runBatch capability fallback", () => {
  it.each(["Worker", "OffscreenCanvas", "convertToBlob"])("uses the isolated local generator when %s is missing", async missing => {
    if (missing === "convertToBlob") vi.stubGlobal("OffscreenCanvas", class {});
    else vi.stubGlobal(missing, undefined);
    const controller = new AbortController();
    const progress = vi.fn();
    const result = output();
    vi.mocked(generateBatch).mockImplementation(async (_rows, _settings, callbacks) => {
      callbacks.progress(75, "Creating your ZIP");
      return result;
    });

    await expect(runBatch(rows, defaultSettings, controller.signal, progress)).resolves.toEqual(result);
    expect(FakeWorker.instances).toEqual([]);
    expect(generateBatch).toHaveBeenCalledExactlyOnceWith(rows, defaultSettings,
      { progress, rowError: expect.any(Function) }, controller.signal);
    expect(progress).toHaveBeenCalledExactlyOnceWith(75, "Creating your ZIP");
  });

  it("preserves a fallback cancellation error instead of turning it into a fatal worker error", async () => {
    vi.stubGlobal("Worker", undefined);
    const controller = new AbortController();
    const error = new DOMException("Cancelled locally", "AbortError");
    vi.mocked(generateBatch).mockRejectedValue(error);
    await expect(runBatch(rows, defaultSettings, controller.signal, vi.fn())).rejects.toBe(error);
    expect(FakeWorker.instances).toEqual([]);
  });
});

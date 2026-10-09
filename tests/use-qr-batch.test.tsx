// @vitest-environment jsdom

import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useQrBatch } from "@/components/tools/use-qr-batch";
import { runBatch } from "@/lib/qr/run-batch";
import { defaultSettings, type BatchResult, type QrRow } from "@/lib/qr/types";

vi.mock("@/lib/qr/run-batch", () => ({ runBatch: vi.fn() }));

const rows: QrRow[] = [{ content: "first", name: "First", row: 1 }];
const output = (): BatchResult => ({
  zip: new ArrayBuffer(8),
  previews: [{ filename: "first.png", png: new ArrayBuffer(4) }],
  errors: [],
  count: 1,
});

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}

const createObjectURL = vi.fn<(blob: Blob) => string>();
const revokeObjectURL = vi.fn<(url: string) => void>();

beforeEach(() => {
  vi.mocked(runBatch).mockReset();
  createObjectURL.mockReset();
  revokeObjectURL.mockReset();
  let nextUrl = 0;
  createObjectURL.mockImplementation(() => `blob:batch-${++nextUrl}`);
  const NativeURL = URL;
  vi.stubGlobal("URL", class extends NativeURL {
    static createObjectURL = createObjectURL;
    static revokeObjectURL = revokeObjectURL;
  });
});

afterEach(() => vi.unstubAllGlobals());

describe("useQrBatch lifecycle", () => {
  it("prepares input, exposes progress and returns previews, ZIP and per-row errors", async () => {
    const batch = deferred<BatchResult>();
    vi.mocked(runBatch).mockReturnValue(batch.promise);
    const { result } = renderHook(() => useQrBatch());
    let pending!: ReturnType<typeof result.current.generate>;

    act(() => {
      pending = result.current.generate([
        { content: " first ", name: "First", row: 1 },
        { content: "first", row: 2 },
        { content: " ", row: 3 },
        { content: "too long", row: 4 },
      ], defaultSettings, true);
    });
    expect(result.current.view).toMatchObject({ phase: "generating", percent: 0, previews: [], zipUrl: null });
    const [prepared, settings, signal, progress] = vi.mocked(runBatch).mock.calls[0];
    expect(prepared).toEqual([
      { content: "first", name: "First", row: 1, filename: "first.png" },
      { content: "too long", row: 4, filename: "qr-004.png" },
    ]);
    expect(settings).toEqual(defaultSettings);
    expect(signal.aborted).toBe(false);

    act(() => progress(75, "Creating your ZIP"));
    expect(result.current.view).toMatchObject({ phase: "generating", percent: 75, stage: "Creating your ZIP" });
    const completed = { ...output(), errors: [{ row: 4, message: "Content is too long" }] };
    await act(async () => { batch.resolve(completed); await pending; });
    expect(result.current.view).toEqual({
      phase: "done", percent: 100, stage: "1 QR codes ready", count: 1,
      zipUrl: "blob:batch-1", previews: [{ filename: "first.png", url: "blob:batch-2" }],
      errors: ["Row 4: Content is too long"],
    });
    expect(await pending).toEqual(result.current.view);
    expect(createObjectURL.mock.calls.map(([blob]) => [blob.type, blob.size])).toEqual([
      ["application/zip", 8], ["image/png", 4],
    ]);
  });

  it("cancels a pending batch, ignores its late progress/results and completes the next batch", async () => {
    const first = deferred<BatchResult>();
    const next = deferred<BatchResult>();
    vi.mocked(runBatch).mockReturnValueOnce(first.promise).mockReturnValueOnce(next.promise);
    const { result } = renderHook(() => useQrBatch());
    let pending!: ReturnType<typeof result.current.generate>;
    act(() => { pending = result.current.generate(rows, defaultSettings, false); });
    const [, , signal, progress] = vi.mocked(runBatch).mock.calls[0];
    act(() => result.current.cancel());
    expect(signal.aborted).toBe(true);
    expect(result.current.view).toMatchObject({ phase: "cancelled", percent: 0, count: 0, previews: [], zipUrl: null });
    const cancelled = result.current.view;
    act(() => progress(99, "Late ZIP progress"));
    expect(result.current.view).toEqual(cancelled);

    let nextPending!: ReturnType<typeof result.current.generate>;
    act(() => { nextPending = result.current.generate(rows, defaultSettings, false); });
    await act(async () => { first.resolve(output()); await pending; });
    expect(await pending).toBeNull();
    expect(result.current.view.phase).toBe("generating");
    expect(createObjectURL).not.toHaveBeenCalled();
    act(() => progress(100, "Late completed batch"));
    expect(result.current.view.percent).toBe(0);
    expect(vi.mocked(runBatch).mock.calls[1][2].aborted).toBe(false);
    await act(async () => { next.resolve(output()); await nextPending; });
    expect(result.current.view).toMatchObject({ phase: "done", count: 1, percent: 100 });
  });

  it("resets a pending batch and ignores its late rejection and progress", async () => {
    const batch = deferred<BatchResult>();
    vi.mocked(runBatch).mockReturnValue(batch.promise);
    const { result } = renderHook(() => useQrBatch());
    let pending!: ReturnType<typeof result.current.generate>;
    act(() => { pending = result.current.generate(rows, defaultSettings, false); });
    const [, , signal, progress] = vi.mocked(runBatch).mock.calls[0];
    act(() => result.current.reset());
    expect(signal.aborted).toBe(true);
    act(() => progress(90, "Late progress"));
    await act(async () => { batch.reject(new Error("Late worker failure")); await pending; });
    expect(await pending).toBeNull();
    expect(result.current.view).toEqual({ phase: "idle", percent: 0, stage: "", previews: [], zipUrl: null, count: 0, errors: [] });
    expect(createObjectURL).not.toHaveBeenCalled();
  });

  it.each(["cancel", "reset", "unmount"] as const)("%s releases every completed object URL and aborts the batch", async action => {
    vi.mocked(runBatch).mockResolvedValue({ ...output(), previews: [
      { filename: "first.png", png: new ArrayBuffer(4) },
      { filename: "second.png", png: new ArrayBuffer(4) },
    ] });
    const { result, unmount } = renderHook(() => useQrBatch());
    await act(async () => { await result.current.generate(rows, defaultSettings, false); });
    const signal = vi.mocked(runBatch).mock.calls[0][2];
    expect(createObjectURL).toHaveBeenCalledTimes(3);

    act(() => { if (action === "unmount") unmount(); else result.current[action](); });
    expect(signal.aborted).toBe(true);
    expect(revokeObjectURL.mock.calls).toEqual([["blob:batch-1"], ["blob:batch-2"], ["blob:batch-3"]]);
    if (action !== "unmount") {
      expect(result.current.view.phase).toBe(action === "reset" ? "idle" : "cancelled");
      expect(result.current.view.zipUrl).toBeNull();
      expect(result.current.view.previews).toEqual([]);
      act(() => result.current.reset());
      unmount();
      expect(revokeObjectURL).toHaveBeenCalledTimes(3);
    }
  });

  it("unmounts an in-flight batch without creating URLs from its late result", async () => {
    const batch = deferred<BatchResult>();
    vi.mocked(runBatch).mockReturnValue(batch.promise);
    const { result, unmount } = renderHook(() => useQrBatch());
    let pending!: ReturnType<typeof result.current.generate>;
    act(() => { pending = result.current.generate(rows, defaultSettings, false); });
    const [, , signal, progress] = vi.mocked(runBatch).mock.calls[0];
    unmount();
    expect(signal.aborted).toBe(true);
    act(() => progress(95, "Late progress"));
    await act(async () => { batch.resolve(output()); await pending; });
    expect(await pending).toBeNull();
    expect(createObjectURL).not.toHaveBeenCalled();
  });

  it("supersedes an active batch and ignores old results while the replacement runs", async () => {
    const old = deferred<BatchResult>();
    const replacement = deferred<BatchResult>();
    vi.mocked(runBatch).mockReturnValueOnce(old.promise).mockReturnValueOnce(replacement.promise);
    const { result } = renderHook(() => useQrBatch());
    let oldPending!: ReturnType<typeof result.current.generate>;
    let replacementPending!: ReturnType<typeof result.current.generate>;
    act(() => { oldPending = result.current.generate(rows, defaultSettings, false); });
    act(() => { replacementPending = result.current.generate(rows, defaultSettings, false); });
    const [, , signal, progress] = vi.mocked(runBatch).mock.calls[0];
    expect(signal.aborted).toBe(true);
    act(() => progress(99, "Obsolete batch"));
    await act(async () => { old.resolve(output()); await oldPending; });
    expect(result.current.view).toMatchObject({ phase: "generating", percent: 0, zipUrl: null });
    expect(createObjectURL).not.toHaveBeenCalled();
    await act(async () => { replacement.resolve(output()); await replacementPending; });
    expect(result.current.view.phase).toBe("done");
  });

  it("releases the previous download when regenerating and allows retry after a fatal error", async () => {
    vi.mocked(runBatch).mockResolvedValueOnce(output()).mockRejectedValueOnce(new Error("Worker failed"))
      .mockResolvedValueOnce(output());
    const { result } = renderHook(() => useQrBatch());
    await act(async () => { await result.current.generate(rows, defaultSettings, false); });
    const previousSignal = vi.mocked(runBatch).mock.calls[0][2];
    let failed: Awaited<ReturnType<typeof result.current.generate>> = null;
    await act(async () => { failed = await result.current.generate(rows, defaultSettings, false); });
    expect(failed).toBeNull();
    expect(previousSignal.aborted).toBe(true);
    expect(revokeObjectURL.mock.calls).toEqual([["blob:batch-1"], ["blob:batch-2"]]);
    expect(result.current.view).toMatchObject({ phase: "error", errors: ["Worker failed"], previews: [], zipUrl: null, count: 0 });
    await act(async () => { await result.current.generate(rows, defaultSettings, false); });
    expect(vi.mocked(runBatch).mock.calls[1][2].aborted).toBe(true);
    expect(result.current.view).toMatchObject({ phase: "done", errors: [], zipUrl: "blob:batch-3" });
  });

  it("gives a useful retry message for non-Error failures", async () => {
    vi.mocked(runBatch).mockRejectedValue("unstructured failure");
    const { result } = renderHook(() => useQrBatch());
    await act(async () => { await result.current.generate(rows, defaultSettings, false); });
    expect(result.current.view).toMatchObject({ phase: "error", errors: ["Generation failed. Please try again."] });
    expect(createObjectURL).not.toHaveBeenCalled();
  });
});

"use client";
import type { SearchResult } from "./types.ts";
let worker: Worker | undefined;
let locale: string | undefined;
let sequence = 0;
const pending = new Map<
  number,
  {
    resolve(value: SearchResult[]): void;
    reject(reason: Error): void;
    cleanup(): void;
  }
>();
function reset(reason: Error) {
  worker?.terminate();
  worker = undefined;
  for (const request of pending.values()) {
    request.cleanup();
    request.reject(reason);
  }
  pending.clear();
}
/** Lazy per-language query-scoped full-text search; parsing and search stay off the UI thread. */
function searchAttempt(
  query: string,
  language: string,
  signal?: AbortSignal,
): Promise<SearchResult[]> {
  if (!query.trim()) return Promise.resolve([]);
  if (signal?.aborted)
    return Promise.reject(new DOMException("Search superseded.", "AbortError"));
  if (worker && locale !== language)
    reset(new DOMException("Search language changed.", "AbortError"));
  if (!worker) {
    locale = language;
    worker = new Worker("/generated/search-worker.mjs", {
      type: "module",
    });
    const current = worker;
    worker.onmessage = ({
      data,
    }: MessageEvent<{
      id: number;
      results?: SearchResult[];
      error?: string;
      errorCode?: string;
    }>) => {
      if (worker !== current) return;
      const request = pending.get(data.id);
      if (!request) return;
      if (data.error && data.errorCode === "SEARCH_VERSION_MISMATCH") {
        reset(Object.assign(new Error(data.error), {code: data.errorCode}));
        return;
      }
      pending.delete(data.id);
      request.cleanup();
      if (data.error) request.reject(Object.assign(new Error(data.error), {code:data.errorCode}));
      else request.resolve(data.results ?? []);
    };
    worker.onerror = () => { if (worker === current) reset(new Error("Search worker is unavailable.")); };
  }
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    const onAbort = () => {
      pending.delete(id);
      worker?.postMessage({cancel:id});
      reject(new DOMException("Search superseded.", "AbortError"));
    };
    pending.set(id, {
      resolve,
      reject,
      cleanup: () => signal?.removeEventListener("abort", onAbort),
    });
    signal?.addEventListener("abort", onAbort, { once: true });
    worker!.postMessage({ id, query, language });
  });
}

/** A release conflict invalidates the Worker module cache; retry each caller only once. */
export function searchDocuments(query: string, language: string, signal?: AbortSignal): Promise<SearchResult[]> {
  return searchAttempt(query, language, signal).catch((error: unknown) => {
    if (error instanceof Error && "code" in error && error.code === "SEARCH_VERSION_MISMATCH" && locale === language)
      return searchAttempt(query, language, signal);
    throw error;
  });
}

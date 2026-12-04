import { fork, type ChildProcess } from "node:child_process";
import { isUnknownRecord } from "../../pcr-core/src/types.ts";
import { buildNodeOptions } from "./build-storage.ts";
import type { SearchLayout, SearchPackRunner, SearchTransport } from "./search-layout.ts";
import type { SearchDocumentInput, SearchWorkerPayload } from "./search-layout-worker.ts";

interface QueuedTask {
  readonly request: SearchWorkerPayload & { id: number };
  readonly resolve: (value: unknown) => void;
  readonly reject: (error: Error) => void;
}
interface WorkerSlot {
  readonly child: ChildProcess;
  readonly joined: Promise<number | null>;
  ready: boolean;
  closed: boolean;
  active: QueuedTask | undefined;
}

export class SearchLayoutPool implements SearchPackRunner {
  private readonly slots: WorkerSlot[] = [];
  private readonly queue: QueuedTask[] = [];
  private nextId = 1;
  private closed = false;
  private fatal: Error | undefined;

  constructor(workers: 1 | 2 | 3 | 4, createChild: typeof fork = fork) {
    const workerFile = new URL(
      import.meta.url.endsWith(".js") ? "./search-layout-worker.js" : "./search-layout-worker.ts",
      import.meta.url,
    );
    for (let i = 0; i < workers; i++) {
      const child = createChild(workerFile, [], {
        serialization: "advanced",
        stdio: ["ignore", "inherit", "inherit", "ipc"],
        env: { ...process.env, NODE_OPTIONS: buildNodeOptions(process.env.NODE_OPTIONS) },
        execArgv: [...process.execArgv, "--max-old-space-size=768"],
      });
      const slot: WorkerSlot = {
        child,
        ready: false,
        closed: false,
        active: undefined,
        joined: new Promise((resolve) =>
          child.once("close", (code) => {
            slot.closed = true;
            if (!this.closed) this.failAll(new Error("Search layout worker closed unexpectedly: " + code));
            resolve(code);
          }),
        ),
      };
      child.on("error", (error) => this.failAll(error));
      child.on("message", (message) => this.onMessage(slot, message));
      this.slots.push(slot);
    }
  }

  private failAll(error: Error): void {
    this.fatal ??= error;
    for (const slot of this.slots) {
      if (slot.active) {
        const task = slot.active;
        slot.active = undefined;
        task.reject(this.fatal);
      }
    }
    while (this.queue.length) this.queue.shift()!.reject(this.fatal);
  }

  private onMessage(slot: WorkerSlot, message: unknown): void {
    if (!isUnknownRecord(message)) {
      this.failAll(new Error("Malformed search layout worker message"));
      return;
    }
    if (message.type === "ready" && message.pid === slot.child.pid) {
      slot.ready = true;
      this.pump();
      return;
    }
    const task = slot.active;
    if (!task || message.id !== task.request.id) {
      this.failAll(new Error("Unexpected search layout worker response"));
      return;
    }
    slot.active = undefined;
    if (message.type === "failure" && isUnknownRecord(message.error)) {
      const error = new Error(String(message.error.message ?? "Search worker failed"));
      error.name = String(message.error.name ?? "Error");
      task.reject(error);
    } else if (message.type === "result") {
      task.resolve(message.result);
    } else {
      this.failAll(new Error("Malformed search layout worker payload"));
      return;
    }
    this.pump();
  }

  private pump(): void {
    if (this.fatal || this.closed) return;
    for (const slot of this.slots) {
      if (!slot.ready || slot.active || !this.queue.length) continue;
      const task = this.queue.shift()!;
      slot.active = task;
      slot.child.send(task.request, (error) => {
        if (error) this.failAll(error);
      });
    }
  }

  private run<T>(payload: SearchWorkerPayload): Promise<T> {
    if (this.fatal) return Promise.reject(this.fatal);
    if (this.closed) return Promise.reject(new Error("Search layout pool is closed"));
    return new Promise<T>((resolve, reject) => {
      this.queue.push({
        request: { ...payload, id: this.nextId++ } as SearchWorkerPayload & { id: number },
        resolve: resolve as (value: unknown) => void,
        reject,
      });
      this.pump();
    });
  }

  buildWires(docs: readonly SearchDocumentInput[], language: string): Promise<string[]> {
    return this.run<string[]>({ type: "build-wires", language, docs: [...docs] });
  }

  planVersion(
    wires: readonly string[],
    sourceCommit: string,
    language: string,
    version: 7 | 8 | 9,
  ): Promise<SearchLayout | undefined> {
    return this.run<SearchLayout | undefined>({
      type: "plan-version",
      wires: [...wires],
      sourceCommit,
      language,
      version,
    });
  }

  encodeBrotli(
    payload: string,
    innerVersion: 7 | 8 | 9,
    context = false,
    compact = false,
    disjoint = false,
    sorted = false,
  ): Promise<SearchTransport | undefined> {
    return this.run<SearchTransport | undefined>({
      type: "encode-brotli",
      payload,
      innerVersion,
      context,
      compact,
      disjoint,
      sorted,
    });
  }

  async close(): Promise<void> {
    this.closed = true;
    for (const slot of this.slots) {
      if (!slot.closed && slot.child.connected) slot.child.send({ type: "stop" });
      else if (!slot.closed) slot.child.kill("SIGTERM");
    }
    await Promise.all(this.slots.map((slot) => slot.joined));
  }
}

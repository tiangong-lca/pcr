import { inspectPcrDirectoryWithRevision } from "./lint-rules.ts";
import { errorMessage, isUnknownRecord } from "../../packages/pcr-core/src/types.ts";

interface LintBatchItem {
  readonly index: number;
  readonly directory: string;
}

function send(message: object): void {
  if (typeof process.send !== "function") {
    throw new Error("PCR lint worker requires an IPC channel.");
  }
  process.send(message);
}

process.on("message", (message: unknown) => {
  if (!isUnknownRecord(message)) return;
  if (message.type === "shutdown") {
    process.disconnect?.();
    process.exit(0);
  }
  if (message.type !== "batch" || typeof message.root !== "string" || !Array.isArray(message.items)) {
    send({ type: "failure", error: "Malformed lint batch request." });
    return;
  }
  try {
    const results = (message.items as LintBatchItem[]).map((item) => {
      const inspected = inspectPcrDirectoryWithRevision(message.root as string, item.directory);
      return {
        index: item.index,
        problems: inspected.problems,
        warnings: inspected.warnings,
      };
    });
    send({ type: "done", results });
  } catch (error) {
    send({ type: "failure", error: errorMessage(error) });
  }
});

send({ type: "ready", pid: process.pid });

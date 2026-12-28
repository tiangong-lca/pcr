import { fork } from "node:child_process";
import os from "node:os";
import type { BuilderOptions, LintDiagnostics } from "./types.ts";
import { isUnknownRecord } from "../../packages/pcr-core/src/types.ts";
import { collectGlobalLintDiagnostics, inspectPcrDirectoryWithRevision } from "./lint-rules.ts";

const MAX_LINT_WORKERS = 16;
const MIN_PARALLEL_PCRS = 16;

export function parseLintWorkers(raw: string | undefined, available = os.availableParallelism()): number {
  const defaultWorkers = Math.max(1, Math.min(8, available));
  if (raw === undefined || raw.trim() === "") return defaultWorkers;
  const trimmed = raw.trim();
  if (!/^[1-9]\d*$/u.test(trimmed)) {
    throw new Error(`PCR_LINT_WORKERS must be a positive integer between 1 and ${MAX_LINT_WORKERS}.`);
  }
  const parsed = Number(trimmed);
  if (parsed > MAX_LINT_WORKERS) {
    throw new Error(`PCR_LINT_WORKERS must be a positive integer between 1 and ${MAX_LINT_WORKERS}.`);
  }
  return parsed;
}

export async function collectLintDiagnosticsParallel(
  options: BuilderOptions,
  requestedWorkers?: number,
): Promise<LintDiagnostics> {
  const { root, pcrDirectories, problems, warnings } = collectGlobalLintDiagnostics(options);
  const workers = requestedWorkers ?? parseLintWorkers(process.env.PCR_LINT_WORKERS);
  if (workers <= 1 || pcrDirectories.length < MIN_PARALLEL_PCRS) {
    for (const directory of pcrDirectories) {
      const inspected = inspectPcrDirectoryWithRevision(root, directory);
      problems.push(...inspected.problems);
      warnings.push(...inspected.warnings);
    }
    return { problems, warnings };
  }

  const workerCount = Math.min(workers, pcrDirectories.length);
  const workerFile = new URL(
    import.meta.url.endsWith(".js") ? "./lint-worker.js" : "./lint-worker.ts",
    import.meta.url,
  );
  const batches: Array<Array<{ index: number; directory: string }>> = Array.from(
    { length: workerCount },
    () => [],
  );
  for (let index = 0; index < pcrDirectories.length; index += 1) {
    batches[index % workerCount]!.push({ index, directory: pcrDirectories[index]! });
  }

  const perIndex = new Array<LintDiagnostics | undefined>(pcrDirectories.length);
  const children = batches.map(
    (items) =>
      new Promise<void>((resolve, reject) => {
        const child = fork(workerFile, [], {
          serialization: "advanced",
          stdio: ["ignore", "inherit", "inherit", "ipc"],
          execArgv: [...process.execArgv],
        });
        let settled = false;
        const finish = (err?: Error) => {
          if (settled) return;
          settled = true;
          try {
            if (child.connected) child.send({ type: "shutdown" });
          } catch {
            // Child already exited.
          }
          if (err) {
            child.kill();
            reject(err);
          } else {
            resolve();
          }
        };
        child.on("error", (err) => finish(err));
        child.on("close", (code) => {
          if (!settled) {
            finish(new Error(`PCR lint worker exited unexpectedly with code ${String(code)}.`));
          }
        });
        child.on("message", (message: unknown) => {
          if (!isUnknownRecord(message)) {
            finish(new Error("Malformed PCR lint worker message."));
            return;
          }
          if (message.type === "ready" && message.pid === child.pid) {
            child.send({ type: "batch", root, items }, (err) => {
              if (err) finish(err);
            });
            return;
          }
          if (message.type === "failure") {
            finish(new Error(typeof message.error === "string" ? message.error : "PCR lint worker failed."));
            return;
          }
          if (message.type === "done" && Array.isArray(message.results)) {
            for (const entry of message.results) {
              if (
                !isUnknownRecord(entry) ||
                typeof entry.index !== "number" ||
                !Array.isArray(entry.problems) ||
                !Array.isArray(entry.warnings)
              ) {
                finish(new Error("Malformed PCR lint worker result entry."));
                return;
              }
              perIndex[entry.index] = {
                problems: entry.problems as string[],
                warnings: entry.warnings as string[],
              };
            }
            finish();
          }
        });
      }),
  );

  await Promise.all(children);

  for (let index = 0; index < pcrDirectories.length; index += 1) {
    const inspected = perIndex[index];
    if (!inspected) {
      throw new Error(`Missing parallel lint result for PCR index ${index}.`);
    }
    problems.push(...inspected.problems);
    warnings.push(...inspected.warnings);
  }
  return { problems, warnings };
}

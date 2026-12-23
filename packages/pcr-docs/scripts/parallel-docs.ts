import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import type { CatalogEntry } from "../../pcr-core/src/types.ts";
import type { PcrRecord } from "../lib/types.ts";
import type { GenerationReport } from "./generation-report.ts";
import { boundInspectorSources } from "../lib/inspector-sources.ts";
import { readOriginalInspector, readRepositoryInspector } from "./inspector-originals.ts";
import { decodeRecordData } from "../lib/record-data.ts";
import { checkRecordSource, RECORD_DATA_PACK_BYTES, writeRecordDataPacks } from "./record-data-packs.ts";

type RecordCheck = { app: string; root: string; out: string; raw: boolean; records: PcrRecord[] };
type SearchCheck = { app: string; out: string; commit: string; reports: GenerationReport["search"] };

export function verifyRecords({ app, root, out, raw, records }: RecordCheck) {
  for (const record of records) {
    const expected = fs.readFileSync(path.join(app, ".generated", record.dataPath), "utf8");
    const sources = boundInspectorSources(record);
    const restored = sources
      ? (raw ? readRepositoryInspector(root, record.dataPath, sources)
        : readOriginalInspector(path.join(out, "generated/raw"), record.dataPath, sources))
      : decodeRecordData(JSON.parse(fs.readFileSync(path.join(out, record.dataUrl), "utf8")), record.dataKey);
    if (JSON.stringify(restored) !== expected) throw new Error("Inspector data changed " + record.dataPath);
  }
  return records.length;
}

const tasks = {
  async catalog({ root, entries }: { root: string; entries: CatalogEntry[] }) {
    const { readMaterialCatalogEntry } = await import("../../pcr-core/src/index.ts");
    return entries.map(entry => readMaterialCatalogEntry(root, entry));
  },
  pack({ stage, records, sourceRoot }: { stage: string; records: PcrRecord[]; sourceRoot: string | undefined }) {
    return records.map(record => {
      const checked = checkRecordSource(stage, record, sourceRoot);
      return checked.sourceBacked ? checked : null;
    });
  },
  verifyRecords,
  async verifySearch({ app, out, commit, reports }: SearchCheck) {
    const { verifySearchAssets } = await import("./search-assets.ts");
    await verifySearchAssets(out, commit, reports, path.join(app, ".generated/search-reference"));
    return reports.length;
  },
  async layout({ wires, commit, language }: { wires: string[]; commit: string; language: string }) {
    const { planDemandSearch } = await import("./search-demand-build.ts");
    const layout = planDemandSearch(wires, commit, language);
    const reference = gzipSync(JSON.stringify({ sourceCommit: commit, language, wires }), { level: 9 });
    return { layout, reference };
  },
};

type Tasks = typeof tasks;
type Task = keyof Tasks;
type Input<K extends Task> = Parameters<Tasks[K]>[0];
type Output<K extends Task> = Awaited<ReturnType<Tasks[K]>>;

// Node's structured clone transfers data only. A successful message and a clean
// worker exit are both required before the parent can publish a result.
function run<K extends Task>(kind: K, input: Input<K>): Promise<Output<K>> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL(import.meta.url), {
      workerData: { docsTask: kind, input },
      resourceLimits: { maxOldGenerationSizeMb: 3072 },
    });
    let response: { value: Output<K> } | undefined;
    worker.once("message", value => { response = value; });
    worker.once("messageerror", reject);
    worker.once("error", reject);
    worker.once("exit", code => {
      if (code !== 0 || !response) reject(new Error("Incomplete documentation worker: " + kind));
      else resolve(response.value);
    });
  });
}

if (!isMainThread && parentPort && workerData?.docsTask) {
  const task = tasks[workerData.docsTask as Task];
  parentPort.postMessage({ value: await task(workerData.input) });
}

export function batches<T>(rows: readonly T[], limit = 12): T[][] {
  const result = Array.from({ length: Math.min(limit, rows.length) }, () => [] as T[]);
  rows.forEach((row, i) => result[i % result.length]!.push(row));
  return result;
}

async function ordered<T, U>(rows: readonly T[], fn: (part: T[]) => Promise<U[]>) {
  const parts = batches(rows);
  const results = await Promise.all(parts.map(fn));
  if (results.some((values, i) => values.length !== parts[i]!.length))
    throw new Error("Incomplete documentation batch");
  return rows.map((_, i) => results[i % parts.length]![Math.floor(i / parts.length)]!);
}

export async function parallelCatalog(root: string) {
  const { readPcrDistributionCatalog } = await import("../../pcr-core/src/index.ts");
  const entries = readPcrDistributionCatalog({ root });
  const rows = await ordered(entries, batch => run("catalog", { root, entries: batch }));
  return rows.filter(row => row !== null);
}

export async function parallelPacks(stage: string, records: PcrRecord[], sourceRoot?: string) {
  const results = await ordered(records, batch => run("pack", { stage, records: batch, sourceRoot }));
  // Mixed transports still need the original ordered packer. No worker writes any bytes.
  if (results.some(result => !result))
    return writeRecordDataPacks(stage, records, sourceRoot ? { sourceRoot } : {});
  const seen = new Set<string>();
  let originalBytes = 0;
  fs.mkdirSync(path.join(stage, "public/data"), { recursive: true });
  results.forEach((result, i) => {
    const record = records[i]!;
    if (!result || record.dataPath !== result.key || seen.has(result.key))
      throw new Error("Duplicate or mismatched inspector record: " + record.dataPath);
    seen.add(result.key);
    originalBytes += result.bytes;
    record.inspectorTransport = "source-yaml-v1";
    record.dataKey = result.key;
    record.dataUrl = result.url;
  });
  return { records: records.length, sourceBacked: records.length, files: 0, bytes: 0,
    originalBytes, largestBytes: 0, targetBytes: RECORD_DATA_PACK_BYTES };
}

export async function parallelVerifyRecords(input: RecordCheck) {
  const counts = await Promise.all(batches(input.records).map(records => run("verifyRecords", { ...input, records })));
  if (counts.reduce((a, b) => a + b, 0) !== input.records.length) throw new Error("Incomplete inspector verification");
}

export async function parallelVerifySearch(input: SearchCheck) {
  const counts = await Promise.all(batches(input.reports, 2).map(reports => run("verifySearch", { ...input, reports })));
  if (!counts.length || counts.reduce((a, b) => a + b, 0) !== input.reports.length)
    throw new Error("Incomplete search verification");
}

export async function parallelLayout(wires: string[], commit: string, language: string) {
  const { layout, reference } = await run("layout", { wires, commit, language });
  // Structured clone represents a Buffer as a Uint8Array.
  for (const file of layout.files) file.payload = Buffer.from(file.payload);
  return { layout, reference: Buffer.from(reference) };
}

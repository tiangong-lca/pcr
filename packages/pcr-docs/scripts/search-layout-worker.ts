import { Index } from "flexsearch";
import { encodeSearchEntries, SEARCH_SCORE_SLOTS } from "../lib/search-wire.ts";
import { searchTerms } from "../lib/search-terms.ts";
import { SearchChannelCapacityError } from "../lib/search-arithmetic.ts";
import type { SearchResult } from "../lib/types.ts";
import { encodeBrotliSearchPack } from "./search-brotli.ts";
import { planVersion, transport } from "./search-layout.ts";

export interface SearchDocumentInput {
  record: SearchResult;
  text: string;
}

/** Both worker schedules must use identical boundaries and original document IDs. */
export function logicalShards(docs: readonly SearchDocumentInput[]): SearchDocumentInput[][] {
  const shards: SearchDocumentInput[][] = [];
  let bucket: SearchDocumentInput[] = [];
  let bytes = 0;
  for (const doc of docs) {
    const size = Buffer.byteLength(doc.text);
    if (bucket.length && bytes + size > 2_000_000) {
      shards.push(bucket);
      bucket = [];
      bytes = 0;
    }
    bucket.push(doc);
    bytes += size;
  }
  if (bucket.length) shards.push(bucket);
  return shards;
}

export async function buildSearchLogicalWires(
  docs: readonly SearchDocumentInput[],
  language: string,
): Promise<string[]> {
  const logicalWires: string[] = [];
  async function encode(bucket: SearchDocumentInput[]): Promise<string> {
    const index = new Index({
      tokenize: "strict",
      resolution: SEARCH_SCORE_SLOTS,
      encode: (value: unknown) => searchTerms(value, language),
    });
    for (const doc of bucket) index.add(Number(doc.record.id), doc.text);
    const entries: Record<string, unknown[]> = {};
    await index.export((key, value) => {
      const parsed: unknown = JSON.parse(value);
      if (!Array.isArray(parsed) || JSON.stringify(parsed) !== value) {
        throw new Error("Unsupported serialized search export: " + language + "/" + key);
      }
      entries[key] = parsed;
    });
    const payload = JSON.stringify({
      ...encodeSearchEntries(entries, 4),
      records: bucket.map((d) => d.record),
    });
    if (Buffer.byteLength(payload) > 20_000_000) {
      throw new Error("Search shard exceeds 20MB: " + language);
    }
    return payload;
  }
  for (const bucket of logicalShards(docs)) {
    logicalWires.push(await encode(bucket));
  }
  return logicalWires;
}

export type SearchWorkerPayload =
  | { type: "build-wires"; language: string; docs: SearchDocumentInput[] }
  | { type: "plan-version"; wires: string[]; sourceCommit: string; language: string; version: 7 | 8 | 9 }
  | { type: "encode-brotli"; payload: string; innerVersion: 7 | 8 | 9; context: boolean; compact: boolean };

export type SearchWorkerRequest = (SearchWorkerPayload & { id: number }) | { type: "stop" };

export async function executeSearchWorkerTask(
  message: SearchWorkerPayload,
): Promise<unknown> {
  if (message.type === "build-wires") {
    return buildSearchLogicalWires(message.docs, message.language);
  }
  if (message.type === "plan-version") {
    try {
      return planVersion(message.wires, message.sourceCommit, message.language, message.version);
    } catch (error) {
      if (message.version === 9 && error instanceof SearchChannelCapacityError) return undefined;
      throw error;
    }
  }
  try {
    return transport(
      encodeBrotliSearchPack(message.payload, message.innerVersion, message.context, message.compact),
    );
  } catch (error) {
    if (message.context && error instanceof SearchChannelCapacityError) return undefined;
    throw error;
  }
}

if (process.send) {
  let stopping = false;
  process.once("disconnect", () => {
    if (!stopping) process.exit(1);
  });
  process.on("message", async (message: SearchWorkerRequest) => {
    if (message.type === "stop") {
      stopping = true;
      process.disconnect();
      return;
    }
    try {
      const result = await executeSearchWorkerTask(message);
      if (process.connected) process.send!({ id: message.id, type: "result", result });
    } catch (error) {
      if (process.connected) {
        process.send!({
          id: message.id,
          type: "failure",
          error: {
            name: error instanceof Error ? error.name : "Error",
            message: error instanceof Error ? error.message : String(error),
          },
        });
      }
    }
  });
  process.send({ type: "ready", pid: process.pid });
}

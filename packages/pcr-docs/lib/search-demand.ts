/** Query-scoped static transport. Legacy whole-language pack budgets do not apply. */
import { searchTerms } from './search-terms.ts';
import type { SearchResult } from './types.ts';
export const SEARCH_DEMAND_VERSION = 15;
import {SEARCH_DEMAND_LIMITS} from './search-budget.ts';
export {SEARCH_DEMAND_LIMITS} from './search-budget.ts';
export class SearchAssetUnavailableError extends Error {}
export class SearchQueryLimitError extends Error { readonly code = "SEARCH_QUERY_LIMIT"; }
export interface DemandFile {
  url: string; bytes: number; gzipBytes: number; sha256: string;
  expandedBytes: number; expandedSha256: string; records: number;
  kind: 'terms' | 'records'; first: string; last: string;
}
export interface DemandManifest {
  schemaVersion: 15; sourceCommit: string; language: string; logicalShardCount: number;
  records: number; files: DemandFile[];
}
export type DemandTerm = [term: string, shard: number, slots: (null | number[])[]];
export type DemandRecord = [shard: number, record: SearchResult];
export const demandObject = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v);
const integer = (v: unknown, max = Number.MAX_SAFE_INTEGER): v is number => typeof v === 'number' && Number.isSafeInteger(v) && v >= 0 && v <= max;
const digestPattern = /^sha256:[a-f0-9]{64}$/u;
export function recordKey(shard: number, id: string): string { return `${String(shard).padStart(8, '0')}:${id.padStart(12, '0')}`; }
export function readDemandManifest(value: unknown, language: string): DemandManifest {
  if (!demandObject(value) || value.schemaVersion !== SEARCH_DEMAND_VERSION || value.language !== language
    || typeof value.sourceCommit !== 'string' || !/^[a-f0-9]{40}$/u.test(value.sourceCommit)
    || !integer(value.logicalShardCount, 100_000) || !integer(value.records) || !Array.isArray(value.files)) throw Error('Invalid on-demand search manifest.');
  const urls = new Set<string>();
  const previous = new Map<string, string>();
  for (const file of value.files) {
    if (!demandObject(file) || (file.kind !== 'terms' && file.kind !== 'records')
      || typeof file.first !== 'string' || typeof file.last !== 'string' || file.first > file.last
      || typeof file.url !== 'string' || !file.url.startsWith(`/generated/search/${encodeURIComponent(language)}/`)
      || !/\/[a-f0-9]{64}\.bin$/u.test(file.url) || urls.has(file.url)
      || !integer(file.bytes, SEARCH_DEMAND_LIMITS.fileBytes) || file.bytes === 0
      || !integer(file.gzipBytes, SEARCH_DEMAND_LIMITS.fileBytes + 1000)
      || !integer(file.expandedBytes, SEARCH_DEMAND_LIMITS.expandedBytes) || file.expandedBytes === 0
      || !integer(file.records) || typeof file.sha256 !== 'string' || !digestPattern.test(file.sha256)
      || file.url !== `/generated/search/${encodeURIComponent(language)}/${file.sha256.slice(7)}.bin`
      || typeof file.expandedSha256 !== 'string' || !digestPattern.test(file.expandedSha256)
      || (previous.get(file.kind) ?? '') > file.first) throw Error('Invalid on-demand search directory.');
    urls.add(file.url); previous.set(file.kind, file.last);
  }
  return value as unknown as DemandManifest;
}
export function demandQueryTerms(query: string, language: string): string[] {
  if (query.length > SEARCH_DEMAND_LIMITS.queryCharacters) throw new SearchQueryLimitError('Search query is too long. Use fewer terms.');
  const terms = searchTerms(query, language);
  if (terms.length > SEARCH_DEMAND_LIMITS.queryTerms) throw new SearchQueryLimitError('Search query has too many terms. Use fewer terms.');
  return terms;
}
export function selectDemandFiles(manifest: DemandManifest, kind: DemandFile['kind'], keys: readonly string[]): DemandFile[] {
  return manifest.files.filter(file => file.kind === kind && keys.some(key => key >= file.first && key <= file.last));
}
export class DemandBudget {
  private readonly files = new Set<string>();
  bytes = 0; expandedBytes = 0;
  reserve(files: readonly DemandFile[]): void {
    const fresh = files.filter(file => !this.files.has(file.url));
    const bytes = this.bytes + fresh.reduce((sum, file) => sum + file.bytes, 0);
    const expanded = this.expandedBytes + fresh.reduce((sum, file) => sum + file.expandedBytes, 0);
    if (this.files.size + fresh.length > SEARCH_DEMAND_LIMITS.queryFiles || bytes > SEARCH_DEMAND_LIMITS.queryBytes || expanded > SEARCH_DEMAND_LIMITS.queryExpandedBytes)
      throw new SearchQueryLimitError('Search is too broad. Add a more specific term.');
    for (const file of fresh) this.files.add(file.url);
    this.bytes = bytes; this.expandedBytes = expanded;
  }
}
export async function boundedSearchBytes(stream: ReadableStream<Uint8Array> | null, maximum: number): Promise<Uint8Array> {
  if (!stream) throw Error('Missing search response body.');
  const reader = stream.getReader(), chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const part = await reader.read(); if (part.done) break;
      size += part.value.byteLength;
      if (size > maximum) throw Error('Search response exceeds its byte limit.');
      chunks.push(part.value);
    }
  } catch (error) { await reader.cancel().catch(() => {}); throw error; }
  finally { reader.releaseLock(); }
  const output = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { output.set(chunk, offset); offset += chunk.length; }
  return output;
}
export const demandDigest = async (bytes: Uint8Array): Promise<string> => 'sha256:' + Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', Uint8Array.from(bytes).buffer)), byte => byte.toString(16).padStart(2, '0')).join('');
export async function decodeDemandFile(file: DemandFile, bytes: Uint8Array): Promise<unknown> {
  if (bytes.length !== file.bytes || await demandDigest(bytes) !== file.sha256) throw Error('Search compressed integrity mismatch.');
  // The compressed bytes are already bounded and authenticated. Feed them directly:
  // WebKit Workers can leave Blob.stream() pending during repeated gzip queries.
  const compressed = new ReadableStream<Uint8Array<ArrayBuffer>>({start(controller) {
    controller.enqueue(Uint8Array.from(bytes));
    controller.close();
  }});
  const decoded = await boundedSearchBytes(compressed.pipeThrough(new DecompressionStream('gzip')), file.expandedBytes);
  if (decoded.length !== file.expandedBytes || await demandDigest(decoded) !== file.expandedSha256) throw Error('Search expanded integrity mismatch.');
  return JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(decoded)) as unknown;
}
export function readDemandTerms(value: unknown, manifest: DemandManifest, file: DemandFile): DemandTerm[] {
  if (!Array.isArray(value)) throw Error('Invalid search postings.');
  const seen = new Set<string>();
  for (const row of value) {
    if (!Array.isArray(row) || row.length !== 3 || typeof row[0] !== 'string' || row[0] < file.first || row[0] > file.last
      || !integer(row[1], manifest.logicalShardCount - 1) || !Array.isArray(row[2]) || row[2].length > 9
      || !row[2].every((slot: unknown) => slot === null || Array.isArray(slot) && slot.every(id => integer(id)))
      || seen.has(`${row[1]}:${row[0]}`)) throw Error('Invalid search postings.');
    seen.add(`${row[1]}:${row[0]}`);
  }
  return value as DemandTerm[];
}
export function readDemandRecords(value: unknown, manifest: DemandManifest, file: DemandFile): DemandRecord[] {
  if (!Array.isArray(value) || value.length !== file.records) throw Error('Invalid search records.');
  const seen = new Set<string>();
  for (const row of value) {
    if (!Array.isArray(row) || row.length !== 2 || !integer(row[0], manifest.logicalShardCount - 1) || !demandObject(row[1])) throw Error('Invalid search record.');
    const r = row[1];
    if (typeof r.id !== 'string' || !/^(0|[1-9][0-9]*)$/u.test(r.id) || r.type !== 'page' || typeof r.url !== 'string'
      || !r.url.startsWith('/') || r.url.startsWith('//') || typeof r.content !== 'string' || typeof r.description !== 'string'
      || (r.breadcrumbs !== undefined && (!Array.isArray(r.breadcrumbs) || !r.breadcrumbs.every(v => typeof v === 'string')))) throw Error('Invalid search record.');
    const key = recordKey(row[0], r.id);
    if (key < file.first || key > file.last || seen.has(key)) throw Error('Invalid search record ownership.');
    seen.add(key);
  }
  return value as DemandRecord[];
}

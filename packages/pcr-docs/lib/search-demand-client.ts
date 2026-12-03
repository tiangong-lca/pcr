import {SearchAssetUnavailableError, DemandBudget, SEARCH_DEMAND_LIMITS, boundedSearchBytes, decodeDemandFile, demandQueryTerms, selectDemandFiles, readDemandTerms, readDemandRecords, recordKey, type DemandFile, type DemandManifest} from './search-demand.ts';
import type {SearchResult} from './types.ts';
export interface DemandIndex {import(key: string, payload: string): void; search(query: string, options: {limit: number}): (string | number)[]}
export function rankSearchResults(results: SearchResult[], query: string, language: string): SearchResult[] {
  const normalized = query.trim().toLowerCase();
  const rank = (title: string) => { const value = title.toLowerCase(); return (value === normalized ? 100 : value.startsWith(normalized) ? 50 : value.includes(normalized) ? 20 : 0) - value.length / 10000; };
  return results.sort((a, b) => rank(b.content) - rank(a.content) || a.content.localeCompare(b.content, language)).slice(0, 30);
}
/** One language/source session; bounded LRU and sequential queries avoid unbounded in-flight expansion. */
export class DemandSearchSession {
  private readonly cache = new Map<string, {value: unknown; bytes: number}>();
  private cacheBytes = 0;
  private tail: Promise<unknown> = Promise.resolve();
  readonly manifest: DemandManifest;
  private readonly createIndex: () => Promise<DemandIndex>;
  constructor(manifest: DemandManifest, createIndex: () => Promise<DemandIndex>) { this.manifest = manifest; this.createIndex = createIndex; }
  private async read(file: DemandFile, signal?: AbortSignal): Promise<unknown> {
    const cached = this.cache.get(file.url);
    if (cached) { this.cache.delete(file.url); this.cache.set(file.url, cached); return cached.value; }
    const response = await fetch(file.url, {redirect: 'error', signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(15_000)]) : AbortSignal.timeout(15_000)});
    if (response.status === 404 || response.status === 410) throw new SearchAssetUnavailableError('Search shard is unavailable.');
    if (!response.ok) throw Error('Search shard is unavailable.');
    const bytes = await boundedSearchBytes(response.body, file.bytes);
    const value = await decodeDemandFile(file, bytes);
    if (file.kind === 'terms') readDemandTerms(value, this.manifest, file); else readDemandRecords(value, this.manifest, file);
    while (this.cacheBytes + file.expandedBytes > SEARCH_DEMAND_LIMITS.cacheBytes && this.cache.size) {
      const first = this.cache.keys().next().value!; this.cacheBytes -= this.cache.get(first)!.bytes; this.cache.delete(first);
    }
    this.cache.set(file.url, {value, bytes: file.expandedBytes}); this.cacheBytes += file.expandedBytes;
    return value;
  }
  query(query: string, signal?: AbortSignal): Promise<SearchResult[]> {
    const result = this.tail.then(() => this.execute(query, signal));
    this.tail = result.catch(() => {}); return result;
  }
  private async execute(query: string, signal?: AbortSignal): Promise<SearchResult[]> {
    signal?.throwIfAborted();
    const {manifest} = this, terms = demandQueryTerms(query, manifest.language);
    if (!terms.length) return [];
    const budget = new DemandBudget(), files = selectDemandFiles(manifest, 'terms', terms);
    budget.reserve(files);
    const wanted = new Set(terms), maps = new Map<number, Map<string, (null | number[])[]>>();
    for (const file of files) for (const [term, shard, slots] of readDemandTerms(await this.read(file, signal), manifest, file)) {
      if (!wanted.has(term)) continue;
      const map = maps.get(shard) ?? new Map<string, (null | number[])[]>();
      if (map.has(term)) throw Error('Duplicate search posting ownership.');
      map.set(term, slots); maps.set(shard, map);
    }
    const hits: {shard: number; id: string; key: string}[] = [];
    for (const [shard, map] of [...maps.entries()].sort(([a], [b]) => a - b)) {
      // Strict intersection: absent terms cannot produce a match. The engine still owns scoring/order.
      if (!terms.every(term => map.has(term))) continue;
      const index = await this.createIndex();
      index.import('1.map', JSON.stringify([...map.entries()]));
      for (const hit of index.search(query, {limit: 30})) hits.push({shard, id: String(hit), key: recordKey(shard, String(hit))});
    }
    const recordFiles = selectDemandFiles(manifest, 'records', hits.map(hit => hit.key));
    budget.reserve(recordFiles);
    const records = new Map<string, SearchResult>(), keys = new Set(hits.map(hit => hit.key));
    for (const file of recordFiles) for (const [shard, record] of readDemandRecords(await this.read(file, signal), manifest, file)) {
      const key = recordKey(shard, record.id);
      if (keys.has(key)) { if (records.has(key)) throw Error('Duplicate search record ownership.'); records.set(key, record); }
    }
    const results: SearchResult[] = [], seen = new Set<string>();
    for (const hit of hits) {
      const record = records.get(hit.key);
      if (!record) throw Error('Missing search result record.');
      if (!seen.has(record.url)) { seen.add(record.url); results.push(record); }
    }
    return rankSearchResults(results, query, manifest.language);
  }
}

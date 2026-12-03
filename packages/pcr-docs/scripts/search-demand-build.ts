import {assertDemandEquivalence} from './search-demand-equivalence.ts';
import {gzipSync, gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {decodeSearchEntries} from '../lib/search-wire.ts';
import {demandObject, recordKey, readDemandManifest, readDemandTerms, readDemandRecords, SEARCH_DEMAND_LIMITS, type DemandFile, type DemandManifest, type DemandTerm, type DemandRecord} from '../lib/search-demand.ts';
export interface DemandLayout {manifest: DemandManifest; manifestText: string; files: {descriptor: DemandFile; payload: Buffer}[]; rawBytes: number; gzipBytes: number}
const hash = (value: string | Uint8Array) => 'sha256:' + createHash('sha256').update(value).digest('hex');
/** Keep native nine-slot postings and logical buckets; only physical ownership changes. */
export function planDemandSearch(wires: readonly string[], sourceCommit: string, language: string): DemandLayout {
  const terms: DemandTerm[] = [], records: DemandRecord[] = [];
  for (const [shard, wire] of wires.entries()) {
    const data: unknown = JSON.parse(wire);
    if (!demandObject(data) || !Array.isArray(data.records)) throw Error('Invalid logical search wire.');
    const entries = decodeSearchEntries(data.entries, data.sparseMaps, 4, data.scoreMasks, data.postingDeltas, data.columnarMaps);
    // New engine export shapes require an explicit transport review, never a silent fallback.
    if (Object.keys(entries).join(',') !== '1.reg,1.map') throw Error('Unsupported on-demand engine export.');
    for (const term of entries['1.map']!) {
      if (!Array.isArray(term) || term.length !== 2 || typeof term[0] !== 'string' || !Array.isArray(term[1])) throw Error('Unsupported term posting.');
      terms.push([term[0], shard, term[1] as (null | number[])[]]);
    }
    for (const record of data.records) records.push([shard, record] as DemandRecord);
  }
  const compare = (a: string, b: string) => a < b ? -1 : a > b ? 1 : 0;
  terms.sort((a, b) => compare(a[0], b[0]) || a[1] - b[1]);
  records.sort((a, b) => compare(recordKey(a[0], a[1].id), recordKey(b[0], b[1].id)));
  const files: DemandLayout['files'] = [];
  function pack<T>(rows: readonly T[], kind: DemandFile['kind'], key: (row: T) => string): void {
    function emit(group: readonly T[]): void {
      if (!group.length) return;
      const text = JSON.stringify(group), payload = gzipSync(text, {level: 9});
      if (Buffer.byteLength(text) > SEARCH_DEMAND_LIMITS.expandedBytes || payload.length > SEARCH_DEMAND_LIMITS.fileBytes) {
        if (group.length === 1) throw Error('One search posting/record exceeds the safe shard limit.');
        const middle = Math.floor(group.length / 2); emit(group.slice(0, middle)); emit(group.slice(middle)); return;
      }
      const sha256 = hash(payload);
      files.push({payload, descriptor: {kind, first: key(group[0]!), last: key(group.at(-1)!),
        url: `/generated/search/${encodeURIComponent(language)}/${sha256.slice(7)}.bin`, bytes: payload.length,
        gzipBytes: gzipSync(payload, {level: 9}).length, sha256, expandedBytes: Buffer.byteLength(text), expandedSha256: hash(text), records: kind === 'records' ? group.length : 0}});
    }
    let group: T[] = [], bytes = 2;
    for (const row of rows) {
      const size = Buffer.byteLength(JSON.stringify(row)) + 1;
      if (bytes + size > 256_000) { emit(group); group = []; bytes = 2; }
      group.push(row); bytes += size;
    }
    emit(group);
  }
  pack(terms, 'terms', row => row[0]); pack(records, 'records', row => recordKey(row[0], row[1].id));
  const manifest: DemandManifest = {schemaVersion: 15, sourceCommit, language, logicalShardCount: wires.length, records: records.length, files: files.map(file => file.descriptor)};
  const manifestText = JSON.stringify(manifest);
  assertDemandDirectoryBudget(manifestText);
  readDemandManifest(manifest, language);
  // Independent native decompressor and validators run before staging any files.
  const restoredTerms: DemandTerm[] = [], restoredRecords: DemandRecord[] = [];
  for (const {payload, descriptor} of files) {
    const expanded = gunzipSync(payload, {maxOutputLength: descriptor.expandedBytes});
    if (hash(expanded) !== descriptor.expandedSha256) throw Error('Search roundtrip mismatch.');
    const data: unknown = JSON.parse(expanded.toString('utf8'));
    if (descriptor.kind === 'terms') for (const row of readDemandTerms(data, manifest, descriptor)) restoredTerms.push(row);
    else for (const row of readDemandRecords(data, manifest, descriptor)) restoredRecords.push(row);
  }
  assertDemandEquivalence(manifest, restoredTerms, restoredRecords, wires);
  return {manifest, manifestText, files, rawBytes: Buffer.byteLength(manifestText) + files.reduce((sum, file) => sum + file.descriptor.bytes, 0), gzipBytes: gzipSync(manifestText, {level: 9}).length + files.reduce((sum, file) => sum + file.descriptor.gzipBytes, 0)};
}
export function assertDemandDirectoryBudget(text: string): void {
  if (Buffer.byteLength(text) > SEARCH_DEMAND_LIMITS.manifestBytes || gzipSync(text, {level: 9}).length > SEARCH_DEMAND_LIMITS.manifestGzipBytes) throw Error('On-demand search directory exceeds the startup budget.');
}

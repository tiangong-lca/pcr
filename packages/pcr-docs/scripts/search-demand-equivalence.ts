import fs from 'node:fs';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
import {isDeepStrictEqual} from 'node:util';
import {decodeSearchEntries} from '../lib/search-wire.ts';
import {demandObject, recordKey, type DemandManifest, type DemandTerm, type DemandRecord} from '../lib/search-demand.ts';

/** Compare every original posting (including slot and ID order) and complete record.
 * Physical term/record ordering may change; logical bucket ownership may not. */
export function assertDemandEquivalence(manifest: DemandManifest, terms: readonly DemandTerm[], records: readonly DemandRecord[], wires: readonly string[]): void {
  if (wires.length !== manifest.logicalShardCount) throw Error('Search reference logical count mismatch');
  const actualTerms = new Map<string, DemandTerm[2]>();
  const actualRecords = new Map<string, DemandRecord[1]>();
  for (const [term, shard, slots] of terms) {
    const key = JSON.stringify([shard, term]);
    if (actualTerms.has(key)) throw Error('Duplicate search reference posting');
    actualTerms.set(key, slots);
  }
  for (const [shard, record] of records) {
    const key = recordKey(shard, record.id);
    if (actualRecords.has(key)) throw Error('Duplicate search reference record');
    actualRecords.set(key, record);
  }
  for (const [shard, wire] of wires.entries()) {
    const original: unknown = JSON.parse(wire);
    if (!demandObject(original) || !Array.isArray(original.records)) throw Error('Invalid search reference wire');
    const entries = decodeSearchEntries(original.entries, original.sparseMaps, 4, original.scoreMasks, original.postingDeltas, original.columnarMaps);
    if (Object.keys(entries).join(',') !== '1.reg,1.map') throw Error('Unsupported search reference export');
    for (const row of entries['1.map']!) {
      if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== 'string') throw Error('Invalid search reference posting');
      const key = JSON.stringify([shard, row[0]]);
      if (!actualTerms.has(key) || !isDeepStrictEqual(actualTerms.get(key), row[1])) throw Error('Search reference posting mismatch');
      actualTerms.delete(key);
    }
    for (const record of original.records) {
      if (!demandObject(record) || typeof record.id !== 'string') throw Error('Invalid search reference record');
      const key = recordKey(shard, record.id);
      if (!actualRecords.has(key) || !isDeepStrictEqual(actualRecords.get(key), record)) throw Error('Search reference record mismatch');
      actualRecords.delete(key);
    }
  }
  if (actualTerms.size || actualRecords.size) throw Error('Unexpected search reference postings or records');
}

export function readDemandReference(root: string, manifest: DemandManifest): string[] {
  const value: unknown = JSON.parse(gunzipSync(fs.readFileSync(path.join(root, manifest.language + '.json.gz'))).toString('utf8'));
  if (!demandObject(value) || value.sourceCommit !== manifest.sourceCommit || value.language !== manifest.language
    || !Array.isArray(value.wires) || !value.wires.every((wire: unknown) => typeof wire === 'string')) throw Error('Search reference source identity mismatch');
  return value.wires as string[];
}

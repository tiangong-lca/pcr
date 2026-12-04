/** V14 normalizes only term-key order, then losslessly transports the normalized v4 wires. */
import {decodeSearchChannel, encodeSearchChannel} from "./search-arithmetic.ts";
import {decodeSearchEntries, encodeSearchEntries} from "./search-wire.ts";

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const utf8 = new TextEncoder();
export const SEARCH_SORTED_PACK_MEMBERS = 256;
const maximumTerms = 1_000_000;
const maximumWireBytes = 20_000_000;
const invalid = (): never => { throw Error('Invalid sorted search transport.'); };
const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
const natural = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
const compare = (a: string, b: string): number => a < b ? -1 : a > b ? 1 : 0;
const json = (value: unknown): string => JSON.stringify(value);
function bound(limit: number): void { if (!natural(limit) || limit < 1 || limit > maximumWireBytes) invalid(); }
function charge(budget: {remaining: number}, amount: number): void {
  if (!natural(amount) || amount > budget.remaining) invalid();
  budget.remaining -= amount;
}
function boundedJson(value: unknown, limit: number): string {
  const text = json(value);
  if (text.length > limit || utf8.encode(text).length > limit) invalid();
  return text;
}
function unsigned(value: number): string {
  if (!natural(value)) return invalid();
  let text = '';
  do { const digit = value % 32; value = Math.floor(value / 32); text += alphabet[digit + (value ? 32 : 0)]!; } while (value);
  return text;
}
/** A streaming integer reader rejects overlong spellings before expanding any term list. */
function integers(text: string): Iterable<number> {
  return {
    *[Symbol.iterator]() {
      let value = 0, scale = 1, start = 0;
      for (let i = 0; i < text.length; i++) {
        const digit = alphabet.indexOf(text[i]!);
        if (digit < 0) return invalid();
        value += (digit % 32) * scale;
        if (!natural(value)) return invalid();
        if (digit < 32) {
          if (unsigned(value) !== text.slice(start, i + 1)) return invalid();
          yield value;
          value = 0; scale = 1; start = i + 1;
        } else {
          scale *= 32;
          if (!Number.isSafeInteger(scale)) return invalid();
        }
      }
      if (start !== text.length) return invalid();
    },
  };
}

/** Native per-term postings remain exact; records and logical shard order are not changed. */
export function normalizeSearchWire(wire: string): string {
  if (wire.length > maximumWireBytes || utf8.encode(wire).length > maximumWireBytes) return invalid();
  const value: unknown = JSON.parse(wire);
  const allowed = new Set(['entries', 'sparseMaps', 'scoreMasks', 'postingDeltas', 'columnarMaps', 'records']);
  if (!record(value) || !Array.isArray(value.records) || Object.keys(value).some(key => !allowed.has(key))) return invalid();
  const entries = decodeSearchEntries(value.entries, value.sparseMaps, 4, value.scoreMasks, value.postingDeltas, value.columnarMaps);
  const sorted: Record<string, unknown[]> = Object.create(null) as Record<string, unknown[]>;
  for (const [key, rows] of Object.entries(entries)) {
    if (!/^[1-9][0-9]*\.map$/u.test(key)) { sorted[key] = rows; continue; }
    const terms: [string, unknown][] = [];
    const seen = new Set<string>();
    for (const row of rows) {
      if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== 'string' || seen.has(row[0])) return invalid();
      seen.add(row[0]); terms.push([row[0], row[1]]);
    }
    sorted[key] = terms.sort((a, b) => compare(a[0], b[0]));
  }
  const next = {...encodeSearchEntries(sorted, 4), records: value.records};
  const restored = decodeSearchEntries(next.entries, next.sparseMaps, 4, next.scoreMasks, next.postingDeltas, next.columnarMaps);
  if (json(restored) !== json(sorted)) return invalid();
  return boundedJson(next, maximumWireBytes);
}

interface Context {
  pack: Record<string, unknown>;
  columns: unknown[];
  shards: unknown[];
  rows: string[];
}
function context(input: unknown, limit: number, decoded=false): Context {
  bound(limit);
  const clone: unknown = JSON.parse(boundedJson(input, limit));
  if (!record(clone) || clone.schemaVersion !== 4 || clone.encoding !== 'v4-columnar-new-reuse-ranked-split-vlq'
    || !Array.isArray(clone.numericColumns) || clone.numericColumns.length !== 5
    || !Array.isArray(clone.shards) || clone.shards.length < 1 || clone.shards.length > SEARCH_SORTED_PACK_MEMBERS) return invalid();
  const first:unknown=clone.numericColumns[0];
  if(decoded&&(!Array.isArray(first)||!first.every((v:unknown)=>typeof v==='string')))return invalid();
  const rows = decoded?first as string[]:decodeSearchChannel(first, {remaining: limit}, 2);
  for (let i = 1; i < 4; i++) {
    const channel: unknown = clone.numericColumns[i];
    if(decoded){if(!Array.isArray(channel)||channel.length!==rows.length||!channel.every((v:unknown)=>typeof v==='string'))return invalid();}
    else if (!record(channel) || !Array.isArray(channel.lengths) || channel.lengths.length !== rows.length) return invalid();
  }
  if (!Array.isArray(clone.numericColumns[4]) || clone.numericColumns[4].length !== rows.length) return invalid();
  return {pack: clone, columns: clone.numericColumns, shards: clone.shards, rows};
}
/** Channel row IDs are explicit; native fallbacks also participate in first-appearance state. */
function visitMaps(value: Context, visit: (columns: unknown[], row: number | undefined) => void): void {
  const ownership = new Set<number>();
  for (const shard of value.shards) {
    if (!record(shard) || !record(shard.entries) || !Array.isArray(shard.records)) return invalid();
    const keys: unknown = shard.columnarMaps ?? [];
    if (!Array.isArray(keys) || keys.length > maximumTerms || new Set(keys).size !== keys.length) return invalid();
    for (const key of keys) {
      if (typeof key !== 'string' || !Object.hasOwn(shard.entries, key)) return invalid();
      const columns: unknown = shard.entries[key];
      if (!Array.isArray(columns)) return invalid();
      if (columns.length === 1) {
        const row: unknown = columns[0];
        if (!natural(row) || row >= value.rows.length || ownership.has(row)) return invalid();
        ownership.add(row); visit(columns, row);
      } else {
        if (columns.length !== 3 || !Array.isArray(columns[0]) || columns[0].length > maximumTerms
          || !Array.isArray(columns[1]) || columns[0].length !== columns[1].length || !Array.isArray(columns[2])) return invalid();
        visit(columns, undefined);
      }
    }
  }
  if (ownership.size !== value.rows.length) return invalid();
}
function frontCode(terms: readonly string[]): {codec: string; lengths: string; suffixes: string} {
  const lengths: string[] = [], suffixes: string[] = [];
  let previous = '';
  for (const term of terms) {
    let length = 0;
    while (length < term.length && length < previous.length && term[length] === previous[length]) length++;
    lengths.push(unsigned(length)); suffixes.push(term.slice(length)); previous = term;
  }
  return {codec: 'sorted-lcp-utf16-v1', lengths: lengths.join(''), suffixes: suffixes.join(' ')};
}
function restoreDictionary(input: unknown, limit: number): string[] {
  if (!record(input) || Object.keys(input).length !== 3 || input.codec !== 'sorted-lcp-utf16-v1'
    || typeof input.lengths !== 'string' || typeof input.suffixes !== 'string'
    || input.lengths.length > limit || input.suffixes.length > limit) return invalid();
  const terms: string[] = [], budget = {remaining: limit};
  let previous = '', offset = 0;
  for (const length of integers(input.lengths)) {
    if (terms.length >= maximumTerms || length > previous.length || offset > input.suffixes.length) return invalid();
    const found = input.suffixes.indexOf(' ', offset), end = found < 0 ? input.suffixes.length : found;
    // Reject expansion before allocating the concatenated term. UTF-8 charging follows immediately.
    if (length + end - offset > budget.remaining) return invalid();
    const term = previous.slice(0, length) + input.suffixes.slice(offset, end);
    if (!term.length || terms.length > 0 && compare(previous, term) >= 0) return invalid();
    let canonicalLength = 0;
    while (canonicalLength < term.length && canonicalLength < previous.length && term[canonicalLength] === previous[canonicalLength]) canonicalLength++;
    if (canonicalLength !== length) return invalid();
    charge(budget, utf8.encode(term).length + (terms.length ? 1 : 0));
    terms.push(term); previous = term; offset = end + 1;
  }
  if (terms.length ? offset !== input.suffixes.length + 1 : input.suffixes !== '') return invalid();
  return terms;
}

/** The caller retains the existing v13 channels/tails; only dictionary and term references change. */
export function encodeSortedSearchContext(input: unknown, limit: number): unknown {
  const value = context(input, limit);
  if (typeof value.pack.dictionary !== 'string') return invalid();
  const dictionary = value.pack.dictionary === '' ? [] : value.pack.dictionary.split(' ');
  if (dictionary.length > maximumTerms || dictionary.some(term => !term.length) || new Set(dictionary).size !== dictionary.length) return invalid();
  const sorted = [...dictionary].sort(compare), ids = new Map(sorted.map((term, id) => [term, id]));
  let next = 0;
  const budget = {remaining: limit};
  visitMaps(value, (columns, row) => {
    let previous = -1, reused = 0, actual = 0, count = 0;
    const gaps: number[] = [];
    let source: Iterable<number>;
    if (row !== undefined) {
      const iterator = integers(value.rows[row]!)[Symbol.iterator]();
      const header = iterator.next();
      if (header.done || header.value > dictionary.length) return invalid();
      count = header.value;
      source = {[Symbol.iterator]: () => iterator};
    } else source = columns[0] as number[];
    let read = 0;
    for (const command of source) {
      if (!natural(command) && row !== undefined) return invalid();
      let id: number;
      if (row !== undefined) {
        if (command === 0) id = next++;
        else { const code = command - 1; reused += code % 2 ? -(code + 1) / 2 : code / 2; id = reused; if (!natural(id) || id >= next) return invalid(); }
      } else {
        if (!Number.isSafeInteger(command)) return invalid();
        actual += command; id = actual;
        if (!natural(id) || id > next) return invalid();
        if (id === next) next++;
      }
      if (id >= dictionary.length || ++read > dictionary.length) return invalid();
      const target = ids.get(dictionary[id]!);
      if (target === undefined || target <= previous) return invalid();
      charge(budget, 1); gaps.push(target - previous - 1); previous = target;
    }
    if (row !== undefined) {
      if (read !== count) return invalid();
      value.rows[row] = gaps.map(unsigned).join('');
    } else columns[0] = gaps;
  });
  if (next !== dictionary.length) return invalid();
  value.pack.dictionary = frontCode(sorted);
  value.columns[0] = encodeSearchChannel(value.rows, 2);
  boundedJson(value.pack, limit);
  return value.pack;
}

/** Rebuild canonical first-appearance commands before the unchanged v13 restoration and hash checks. */
export function restoreSortedSearchContext(input: unknown, limit: number, decoded=false): unknown {
  const value = context(input, limit,decoded), terms = restoreDictionary(value.pack.dictionary, limit);
  const encounter: string[] = [], seen = new Map<string, number>(), budget = {remaining: limit};
  visitMaps(value, (columns, row) => {
    const source: Iterable<number> = row === undefined ? columns[0] as number[] : integers(value.rows[row]!);
    let id = -1, reused = 0, actual = 0, count = 0;
    const commands: string[] = [], deltas: number[] = [];
    for (const gap of source) {
      if (!natural(gap)) return invalid();
      id += gap + 1;
      if (!natural(id) || id >= terms.length || ++count > terms.length) return invalid();
      const term = terms[id]!;
      let oldId = seen.get(term), command: number;
      if (oldId === undefined) { oldId = encounter.length; seen.set(term, oldId); encounter.push(term); command = 0; }
      else { const delta = oldId - reused; command = (delta < 0 ? -delta * 2 - 1 : delta * 2) + 1; reused = oldId; }
      if (row === undefined) { const delta = oldId - actual; charge(budget, String(delta).length + 1); deltas.push(delta); }
      else { const text = unsigned(command); charge(budget, text.length); commands.push(text); }
      actual = oldId;
    }
    if (row === undefined) columns[0] = deltas;
    else { const header = unsigned(count); charge(budget, header.length + 1); value.rows[row] = header + commands.join(''); }
  });
  if (encounter.length !== terms.length) return invalid();
  value.pack.dictionary = encounter.join(' ');
  value.columns[0] = decoded?value.rows:encodeSearchChannel(value.rows, 2);
  boundedJson(value.pack, limit);
  return value.pack;
}

import {decodeBrotliSearchPack,encodeBrotliSearchPack} from "./search-brotli.ts";
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {packSearchShards,unpackSearchFile,readSearchManifest,type SearchManifest,type SearchPhysicalFile} from '../lib/search-pack.ts';
import {escapeSearchDictionary, planSearchPacksAsync, planVersion, transport} from './search-layout.ts';
import {SearchLayoutPool} from './search-layout-pool.ts';
import {buildSearchLogicalWires} from './search-layout-worker.ts';
type Layout={manifest:SearchManifest;manifestText:string;files:{descriptor:SearchPhysicalFile;payload:string}[];rawBytes:number;gzipBytes:number};
type Planner=(wires:readonly string[],commit:string,language:string)=>Layout;
const commit='a'.repeat(40),language='zh-CN';
const hash=(value:string|Uint8Array)=>'sha256:'+createHash('sha256').update(value).digest('hex');
test('dictionary spelling preserves exact values and changes no record or native field',()=>{
  const canonical=packSearchShards([wire(0,['中文','😀','\ud800','literal space','constructor'])],commit,language,0,7);
  const escaped=escapeSearchDictionary(canonical);
  assert.notEqual(escaped,canonical);
  assert.deepEqual(JSON.parse(escaped),JSON.parse(canonical));
  const original:unknown=JSON.parse(canonical);
  assert.ok(original&&typeof original==='object'&&'dictionary' in original&&Array.isArray(original.dictionary));
  const dictionary=JSON.stringify(original.dictionary),marker='"dictionary":'+dictionary;
  const index=canonical.indexOf(marker),start=index+'"dictionary":'.length;
  const expected=canonical.slice(0,start)+dictionary.replace(/[\u007f-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'))+canonical.slice(start+dictionary.length);
  assert.equal(escaped,expected);
  assert.ok(escaped.includes('完整中文😀'),'record text retains its original spelling');
  for(const bad of ['{}','{"dictionary":[1]}','{"dictionary":null}'])assert.throws(()=>escapeSearchDictionary(bad));
});
async function planner():Promise<Planner>{
  const module:unknown=await import(new URL('./search-layout.ts',import.meta.url).href).catch((error:unknown)=>{
    if(error&&typeof error==='object'&&Reflect.get(error,'code')==='ERR_MODULE_NOT_FOUND')return {};
    throw error;
  });
  const value=module&&typeof module==='object'?Reflect.get(module,'planSearchPacks'):undefined;
  assert.equal(typeof value,'function','lossless bounded search layout planner must be available');
  return value as Planner;
}
function wire(i:number,terms=Array.from({length:120},(_,j)=>'条目'+String.fromCharCode(0x4e00+(j*37)%2000)+String.fromCharCode(0x4e00+(j*71)%2000))):string{
  return JSON.stringify({entries:{map:[terms,terms.map(()=>513),terms.map((_,j)=>[i*10+j])],native:[['constructor',null],['__proto__','😀\ud800']]},columnarMaps:['map'],records:[{id:'0',url:'/same',content:'完整中文😀'+i,description:'',breadcrumbs:[],extra:{preserve:[null,{i}]}}]});
}
function greedy(wires:readonly string[]):Layout{
  const files:Layout['files']=[];
  for(let start=0;start<wires.length;start+=16){
    const group=wires.slice(start,start+16),payload=packSearchShards(group,commit,language,start,7);
    const logicalShards=group.map(text=>({wireBytes:Buffer.byteLength(text),wireSha256:hash(text),records:1}));
    const descriptor:SearchPhysicalFile={url:`/generated/search/${language}/pack-${String(files.length).padStart(3,'0')}.json`,bytes:Buffer.byteLength(payload),gzipBytes:gzipSync(payload,{level:9}).length,sha256:hash(payload),firstLogicalShard:start,logicalShardCount:group.length,records:group.length,logicalShards};
    files.push({payload,descriptor});
  }
  const manifest:SearchManifest={schemaVersion:7,sourceCommit:commit,language,logicalShardCount:wires.length,files:files.map(f=>f.descriptor)},manifestText=JSON.stringify(manifest);
  return {manifest,manifestText,files,rawBytes:Buffer.byteLength(manifestText)+files.reduce((n,f)=>n+f.descriptor.bytes,0),gzipBytes:gzipSync(manifestText,{level:9}).length+files.reduce((n,f)=>n+f.descriptor.gzipBytes,0)};
}
test('layout retains exact ordered logical bytes, native entries and complete duplicate records',async()=>{
  const plan=await planner(),wires=Array.from({length:35},(_,i)=>wire(i)),before=[...wires],layout=plan(wires,commit,language);
  const manifest=readSearchManifest(layout.manifest,language),restored:string[]=[];
  for(const f of layout.files){assert.ok(f.descriptor.logicalShardCount>0&&f.descriptor.logicalShardCount<=16);restored.push(...(await unpackSearchFile(manifest,f.descriptor,Buffer.from(f.payload),hash,decodeBrotliSearchPack)).map(v=>JSON.stringify(v)));}
  assert.deepEqual(restored,wires);assert.deepEqual(wires,before);
  assert.equal(layout.rawBytes,Buffer.byteLength(layout.manifestText)+layout.files.reduce((n,f)=>n+Buffer.byteLength(f.payload),0));
  assert.equal(layout.gzipBytes,gzipSync(layout.manifestText,{level:9}).length+layout.files.reduce((n,f)=>n+gzipSync(f.payload,{level:9}).length,0));
});
test('layout reduces duplicated adjacent topic dictionaries without discarding records',async()=>{
  const dictionaries=Array.from({length:3},(_,group)=>Array.from({length:600},(_,j)=>String.fromCharCode(0x4e00+group*2000+j)+String.fromCharCode(0x4e00+group*2000+(j*71)%1000)));
  const plan=await planner(),wires=Array.from({length:35},(_,i)=>wire(i,dictionaries[Math.floor(i/12)]!)),baseline=greedy(wires),layout=plan(wires,commit,language);
  assert.ok(layout.gzipBytes<baseline.gzipBytes,`${layout.gzipBytes} must improve on ${baseline.gzipBytes}`);
  assert.equal(layout.manifest.logicalShardCount,35);assert.equal(layout.files.reduce((n,f)=>n+f.descriptor.records,0),35);
});
test('the original physical layout remains a candidate and larger inputs stay contiguous and bounded',async()=>{
  const plan=await planner(),wires=Array.from({length:79},(_,i)=>wire(i,['alpha','beta'])),layout=plan(wires,commit,language);
  assert.ok(layout.gzipBytes<=greedy(wires).gzipBytes);
  let next=0;for(const file of layout.files){assert.equal(file.descriptor.firstLogicalShard,next);assert.ok(file.descriptor.logicalShardCount<=16);next+=file.descriptor.logicalShardCount;}
  assert.equal(next,wires.length);
  const empty=plan([],commit,language);assert.equal(readSearchManifest(empty.manifest,language).logicalShardCount,0);
});
test('layout preserves the restored-wire limit even when a smaller physical pack would exceed it',async()=>{
  const term='中'.repeat(340000),topics=[0,1].map(group=>Array.from({length:125},(_,i)=>createHash('sha256').update(`topic${group}:${i}`).digest('hex')).join(''));
  const wires=Array.from({length:17},(_,i)=>{
    const keys=Array.from({length:i===16?19:1},(_,j)=>`map${j}`);
    return JSON.stringify({entries:Object.fromEntries(keys.map(key=>[key,[[term],[513],[[i]]]])),columnarMaps:keys,records:[{id:'0',url:'/same',content:topics[i<8?0:1]}]});
  });
  assert.doesNotThrow(()=>readSearchManifest(greedy(wires).manifest,language),'the original layout is accepted');
  const layout=(await planner())(wires,commit,language);
  assert.doesNotThrow(()=>readSearchManifest(layout.manifest,language),'compression must preserve every original expansion guard');
});
test('an unavailable v8 layout cannot suppress an eligible v7 layout',async()=>{
  const terms=Array.from({length:5000},(_,i)=>'term-'+i);
  const source={entries:{map:[terms,terms.map(()=>513),terms.map(()=>[1000,-1,2])]},columnarMaps:['map'],records:[{content:''}]};
  source.records[0]!.content='x'.repeat(19_999_000-Buffer.byteLength(JSON.stringify(source)));
  const wires=[JSON.stringify(source)],baseline=greedy(wires);
  assert.ok(baseline.rawBytes<20_000_000);
  assert.ok(Buffer.byteLength(packSearchShards(wires,commit,language,0,8))>20_000_000,'negative-remainder native fallback is too large');
  const layout=(await planner())(wires,commit,language);
  assert.ok(layout.manifest.schemaVersion===7||layout.manifest.schemaVersion===10);
  assert.doesNotThrow(()=>readSearchManifest(layout.manifest,language));
});

test('parallel search layout pool produces byte-for-byte identical wires and packs to serial planning', async () => {
  const plan = await planner();
  const docs = Array.from({ length: 12 }, (_, i) => ({
    record: {
      id: String(i),
      type: 'page' as const,
      url: `/zh/docs/pcr/item-${i}/`,
      content: `条目标题 ${i}`,
      description: `条目描述 ${i}`,
      language,
      kind: 'pcr' as const,
      breadcrumbs: ['PCR'],
    },
    text: `条目 ${i} 生命周期评价核算规则 ${'碳足迹 '.repeat(15)}`,
  }));
  const serialWires = await buildSearchLogicalWires(docs, language);
  const wires = Array.from({ length: 35 }, (_, i) => wire(i));
  const serialLayout = plan(wires, commit, language);
  const pool = new SearchLayoutPool(2);
  try {
    const [parallelWires, parallelLayout] = await Promise.all([
      pool.buildWires(docs, language),
      planSearchPacksAsync(wires, commit, language, pool),
    ]);
    assert.deepEqual(parallelWires, serialWires);
    assert.equal(parallelLayout.manifestText, serialLayout.manifestText);
    assert.deepEqual(parallelLayout.files, serialLayout.files);
    const inner = packSearchShards([wire(0, ['中文'])], commit, language, 0, 8, true);
    const disjoint = await pool.encodeBrotli(inner, 8, true, true, true);
    assert.equal(disjoint?.payload, encodeBrotliSearchPack(inner, 8, true, true, true));
    await assert.rejects(pool.planVersion(['{bad'], commit, language, 7));
  } finally {
    await pool.close();
  }
  await assert.rejects(pool.buildWires([], language), /closed/u);
});

test('async planning retains the v13 fallback when earlier transports exceed the language budget', async () => {
  const wires = [wire(0, ['中文'])];
  // Simulate over-budget earlier candidates without allocating a full production corpus.
  const overBudget = 4_000_001;
  const layout = await planSearchPacksAsync(wires, commit, language, {
    async planVersion(input, source, locale, version) {
      return {...planVersion(input, source, locale, version)!, gzipBytes: overBudget};
    },
    async encodeBrotli(payload, version, context, compact, disjoint) {
      const encoded = transport(encodeBrotliSearchPack(payload, version, context, compact, disjoint));
      return disjoint ? encoded : {...encoded, gzipBytes: overBudget};
    },
  });
  assert.equal(layout.manifest.schemaVersion, 13);
  const manifest = readSearchManifest(layout.manifest, language);
  const restored = await unpackSearchFile(manifest, layout.files[0]!.descriptor,
    Buffer.from(layout.files[0]!.payload), hash, decodeBrotliSearchPack);
  assert.deepEqual(restored.map(value => JSON.stringify(value)), wires);
});

test('async planning selects v14 only after legacy budgets fail and binds normalized wires', async () => {
  const {normalizeSearchWire} = await import('../lib/search-sorted.ts');
  const {encodeSearchEntries} = await import('../lib/search-wire.ts');
  const input = JSON.stringify({...encodeSearchEntries({'1.reg':[0,1], '1.map':[['water',[[0,1]]],['allocation',[[1,0]]]]},4),records:[{id:'0'},{id:'1'}]});
  const overBudget = 4_000_001;
  const layout = await planSearchPacksAsync([input], commit, language, {
    async planVersion(wires, source, locale, version) {
      return {...planVersion(wires, source, locale, version)!, gzipBytes:overBudget};
    },
    async encodeBrotli(payload, version, context, compact, disjoint, sorted) {
      const result = transport(encodeBrotliSearchPack(payload, version, context, compact, disjoint, sorted));
      return sorted ? result : {...result,gzipBytes:overBudget};
    },
  });
  assert.equal(layout.manifest.schemaVersion,14);
  const manifest=readSearchManifest(layout.manifest,language),file=layout.files[0]!;
  const restored=await unpackSearchFile(manifest,file.descriptor,Buffer.from(file.payload),hash,decodeBrotliSearchPack);
  assert.deepEqual(restored.map(value=>JSON.stringify(value)),[normalizeSearchWire(input)]);
});

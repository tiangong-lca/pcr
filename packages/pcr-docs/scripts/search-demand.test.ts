import test from 'node:test';
import assert from 'node:assert/strict';
import {Index} from 'flexsearch';
import {randomBytes} from 'node:crypto';
import {gzipSync, gunzipSync} from 'node:zlib';
import {evaluateDemandSearchWarnings, planDemandSearch} from './search-demand-build.ts';
import {DemandSearchSession, rankSearchResults} from '../lib/search-demand-client.ts';
import {DemandBudget, SEARCH_DEMAND_LIMITS, boundedSearchBytes, decodeDemandFile, readDemandManifest, demandQueryTerms} from '../lib/search-demand.ts';
import {encodeSearchEntries, SEARCH_SCORE_SLOTS} from '../lib/search-wire.ts';
import {searchTerms} from '../lib/search-terms.ts';
import type {SearchResult} from '../lib/types.ts';
const commit = 'a'.repeat(40);
const engine = (language: string) => new Index({tokenize:'strict',resolution:SEARCH_SCORE_SLOTS,encode:(value:unknown)=>searchTerms(value,language)});
async function fixture(language: string) {
 const native: {index: Index; records: SearchResult[]}[] = [], wires: string[] = [];
 for(let shard=0;shard<4;shard++){
  const index=engine(language),records:SearchResult[]=[];
  for(let id=0;id<90;id++){
   const content=id===0?'Wheat':id===1?'Wheat seed':`Scope ${shard} ${id} 小麦`;
   const record:SearchResult={id:String(id),type:'page',url:id===0?'/same/':`/fixture/${shard}/${id}/`,content,description:'完整适用范围 full context '.repeat(12),breadcrumbs:['PCR',`Classification ${shard}`]};
   index.add(id,`${content} water wheat allocation 边界 小麦 珊瑚 cpc:3.0:01111 pcr_rule_boundary 550e8400-e29b-41d4-a716-446655440000 ${id%2===0?'rare_term':''}`);
   records.push(record);
  }
  const entries:Record<string,unknown[]>={};await index.export((key,value)=>{entries[key]=JSON.parse(value) as unknown[];});
  wires.push(JSON.stringify({...encodeSearchEntries(entries,4),records}));native.push({index,records});
 }
 return {layout:planDemandSearch(wires,commit,language),native,wires};
}
for(const language of ['en-US','zh-CN'])test(`on-demand ${language}: exact legacy results, cross-classification, CJK, IDs and warm caching`,async()=>{
 const {layout,native,wires}=await fixture(language);
 assert.deepEqual(planDemandSearch(wires,commit,language),layout,'deterministic output');
 const requests:string[]=[];
 const original=globalThis.fetch;
 globalThis.fetch=async(input)=>{const url=String(input);requests.push(url);const file=layout.files.find(f=>f.descriptor.url===url);return new Response(file?.payload?new Uint8Array(file.payload):null,{status:file?200:404});};
 try{
  const session=new DemandSearchSession(layout.manifest,async()=>engine(language));
  for(const query of ['wheat','wheat water','water rare_term','小麦','瑚','珊瑚','边界','ＷＨＥＡＴ','cpc:3.0:01111','pcr_rule_boundary','550e8400-e29b-41d4-a716-446655440000','absent-term']){
   const expected:SearchResult[]=[],seen=new Set<string>();
   for(const {index,records}of native)for(const id of index.search(query,{limit:30})){
    const record=records.find(r=>r.id===String(id))!;if(!seen.has(record.url)){seen.add(record.url);expected.push(record);}
   }
   assert.deepEqual(await session.query(query),rankSearchResults(expected,query,language),query);
  }
  const before=requests.length;await session.query('wheat');assert.equal(requests.length,before,'warm cache');
  assert.ok(!requests.some(url=>url.includes('pack-')));
 }finally{globalThis.fetch=original;}
});
test('bounded compressed/expanded integrity, directory poisoning, and retry',async()=>{
 const {layout}=await fixture('en-US'),file=layout.files[0]!;
 await assert.rejects(decodeDemandFile(file.descriptor,new Uint8Array(file.payload.slice(1))),/integrity/);
 await assert.rejects(decodeDemandFile({...file.descriptor,expandedBytes:1},file.payload),/limit/);
 await assert.rejects(decodeDemandFile({...file.descriptor,expandedSha256:'sha256:'+'0'.repeat(64)},file.payload),/integrity/);
 for(const bad of [{...layout.manifest,sourceCommit:'bad'},{...layout.manifest,files:[{...file.descriptor,url:'https://evil.example/payload'}]},{...layout.manifest,files:[file.descriptor,file.descriptor]}])assert.throws(()=>readDemandManifest(bad,'en-US'));
 let failed=true;const original=globalThis.fetch;
 globalThis.fetch=async input=>{const asset=layout.files.find(f=>f.descriptor.url===String(input))!;return new Response(new Uint8Array(failed?asset.payload.slice(1):asset.payload));};
 try{const session=new DemandSearchSession(layout.manifest,async()=>engine('en-US'));await assert.rejects(session.query('wheat'));failed=false;assert.ok((await session.query('wheat')).length);}finally{globalThis.fetch=original;}
});
test('authenticated gzip decoding completes without a Worker Blob source and preserves byte-view bounds',async(t)=>{
 const {layout}=await fixture('zh-CN');
 // Model the unavailable host-backed Blob source observed in native WebKit Workers.
 // Decoding already owns authenticated compressed bytes and must not depend on it.
 t.mock.method(Blob.prototype,'stream',()=>{throw Error('Worker Blob stream unavailable');});
 for(const file of layout.files){
  const padded=new Uint8Array(file.payload.length+11);padded.fill(255);padded.set(file.payload,4);
  const bytes=padded.subarray(4,4+file.payload.length);
  assert.deepEqual(await decodeDemandFile(file.descriptor,bytes),JSON.parse(gunzipSync(file.payload).toString('utf8')) as unknown);
  await assert.rejects(decodeDemandFile({...file.descriptor,expandedBytes:1},bytes),/limit/);
 }
});
test('query and high-frequency fanout guards fail before over-budget fetches, including warm queries',async()=>{
 const {layout}=await fixture('en-US'),file=layout.files[0]!.descriptor;
 const budget=new DemandBudget();
 assert.throws(()=>budget.reserve(Array.from({length:SEARCH_DEMAND_LIMITS.queryFiles+1},(_,id)=>({...file,url:String(id)}))),/too broad/);
 assert.throws(()=>demandQueryTerms('x'.repeat(1025),'en-US'),/too long/);
 assert.throws(()=>demandQueryTerms(Array.from({length:60},(_,i)=>'word'+i).join(' '),'en-US'),/too many/);
 let cancelled=false;
 const stream=new ReadableStream<Uint8Array>({pull(controller){controller.enqueue(new Uint8Array(32));},cancel(){cancelled=true;}});
 await assert.rejects(boundedSearchBytes(stream,10),/limit/);assert.equal(cancelled,true);
 assert.ok(gzipSync('test').length>0);
});
test('a rare query loads only its term range and candidate records across a thousand-record corpus',async()=>{
 const language='en-US',index=engine(language),records:SearchResult[]=[];
 for(let id=0;id<1200;id++){
  const token=`unique${String(id).padStart(4,'0')}${'q'.repeat(250)}`;
  index.add(id,token);
  records.push({id:String(id),type:'page',url:`/record/${id}/`,content:token,description:'Full source context'});
 }
 const entries:Record<string,unknown[]>={};await index.export((key,value)=>{entries[key]=JSON.parse(value) as unknown[];});
 const layout=planDemandSearch([JSON.stringify({...encodeSearchEntries(entries,4),records})],commit,language);
 assert.ok(layout.files.filter(f=>f.descriptor.kind==='terms').length>1);
 const fetched:string[]=[],original=globalThis.fetch;
 globalThis.fetch=async input=>{const url=String(input);fetched.push(url);return new Response(new Uint8Array(layout.files.find(f=>f.descriptor.url===url)!.payload));};
 try{
  const session=new DemandSearchSession(layout.manifest,async()=>engine(language));
  assert.deepEqual(await session.query(records[0]!.content),[records[0]]);
  assert.equal(fetched.length,2,'one posting range and one record range');
  assert.ok(fetched.length<layout.files.length,'unrelated cold ranges must remain unloaded');
  const before=fetched.length;assert.deepEqual(await session.query('zzzznotpresent'),[]);assert.equal(fetched.length,before,'directory can reject out-of-range tokens');
 }finally{globalThis.fetch=original;}
});
test('frequent terms straddling physical ranges remain complete and preserve the original cutoff',async()=>{
 const wires:string[]=[];
 for(let shard=0;shard<70;shard++){
  const records=Array.from({length:1000},(_,id):SearchResult=>({id:String(id),type:'page',url:`/s/${shard}/${id}/`,content:`Common ${shard} ${id}`,description:''}));
  // Every original per-bucket result list retains its complete thousand-ID posting.
  wires.push(JSON.stringify({...encodeSearchEntries({'1.reg':records.map((_,id)=>id),'1.map':[['common',[records.map((_,id)=>id)]]]},4),records}));
 }
 const layout=planDemandSearch(wires,commit,'en-US');
 // A single frequent term may share a directory boundary, without losing ownership.
 const terms=layout.files.filter(f=>f.descriptor.kind==='terms');
 assert.ok(terms.length>1);
 const original=globalThis.fetch;
 globalThis.fetch=async input=>new Response(new Uint8Array(layout.files.find(f=>f.descriptor.url===String(input))!.payload));
 try{
  const session=new DemandSearchSession(layout.manifest,async()=>engine('en-US'));
  const result=await session.query('common');
  const candidates:Array<SearchResult>=wires.flatMap(wire=>{const value=JSON.parse(wire) as {records:SearchResult[]};return value.records.slice(0,30);});
  assert.deepEqual(result,rankSearchResults(candidates,'common','en-US'));
 }finally{globalThis.fetch=original;}
});
test('static verification authenticates roots, compressed bytes and complete source-bound accounting',async()=>{
 const fs=await import('node:fs'),path=await import('node:path'),{tmpdir}=await import('node:os'),{createHash}=await import('node:crypto');
 const {verifySearchAssets}=await import('./search-assets.ts');
 const {layout,wires}=await fixture('en-US'),root=fs.mkdtempSync(path.join(tmpdir(),'search-demand-assets-'));
 const manifest={url:'/generated/search/en-US/manifest.json',bytes:Buffer.byteLength(layout.manifestText),gzipBytes:gzipSync(layout.manifestText,{level:9}).length,records:0,sha256:'sha256:'+createHash('sha256').update(layout.manifestText).digest('hex')};
 const report={language:'en-US',records:layout.manifest.records,rawBytes:layout.rawBytes,gzipBytes:layout.gzipBytes,shards:layout.manifest.files,manifest,logicalShardCount:layout.manifest.logicalShardCount};
 try{
  fs.writeFileSync(path.join(root,'en-US.json.gz'),gzipSync(JSON.stringify({sourceCommit:commit,language:'en-US',wires})));
  fs.mkdirSync(path.join(root,'generated/search/en-US'),{recursive:true});
  fs.writeFileSync(path.join(root,manifest.url),layout.manifestText);
  const roots='export default '+JSON.stringify({'en-US':{sourceCommit:commit,sha256:manifest.sha256,bytes:manifest.bytes}})+';\n';
  fs.writeFileSync(path.join(root,'generated/search-roots.mjs'),roots);
  for(const file of layout.files)fs.writeFileSync(path.join(root,file.descriptor.url),file.payload);
  await verifySearchAssets(root,commit,[report],root);
  await assert.rejects(verifySearchAssets(root,'b'.repeat(40),[report],root),/source/);
  await assert.rejects(verifySearchAssets(root,commit,[{...report,rawBytes:0}],root),/accounting/);
  fs.writeFileSync(path.join(root,'generated/search-roots.mjs'),roots.replace(commit,'b'.repeat(40)));
  await assert.rejects(verifySearchAssets(root,commit,[report],root),/binding/);
  fs.writeFileSync(path.join(root,'generated/search-roots.mjs'),roots);
  fs.appendFileSync(path.join(root,layout.files[0]!.descriptor.url),'x');
  await assert.rejects(verifySearchAssets(root,commit,[report],root),/physical/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

test('final assets must equal all original terms, posting ID order and full records even after valid rehashing',async()=>{
 const fs=await import('node:fs'),path=await import('node:path'),{tmpdir}=await import('node:os');
 const {sha256}=await import('./markdown.ts'),{verifySearchAssets}=await import('./search-assets.ts');
 const {decodeSearchEntries}=await import('../lib/search-wire.ts');
 const {wires}=await fixture('en-US'),root=fs.mkdtempSync(path.join(tmpdir(),'search-full-equivalence-'));
 const reference={sourceCommit:commit,language:'en-US',wires};
 fs.writeFileSync(path.join(root,'en-US.json.gz'),gzipSync(JSON.stringify(reference)));
 async function verify(candidate:string[]){
  const layout=planDemandSearch(candidate,commit,'en-US');
  fs.mkdirSync(path.join(root,'generated/search/en-US'),{recursive:true});
  fs.writeFileSync(path.join(root,'generated/search/en-US/manifest.json'),layout.manifestText);
  const manifest={url:'/generated/search/en-US/manifest.json',bytes:Buffer.byteLength(layout.manifestText),gzipBytes:gzipSync(layout.manifestText,{level:9}).length,records:0,sha256:sha256(layout.manifestText)};
  fs.writeFileSync(path.join(root,'generated/search-roots.mjs'),'export default '+JSON.stringify({'en-US':{sourceCommit:commit,sha256:manifest.sha256,bytes:manifest.bytes}})+';\n');
  for(const file of layout.files)fs.writeFileSync(path.join(root,file.descriptor.url),file.payload);
  const report={language:'en-US',records:layout.manifest.records,rawBytes:layout.rawBytes,gzipBytes:layout.gzipBytes,shards:layout.manifest.files,manifest,logicalShardCount:layout.manifest.logicalShardCount};
  return verifySearchAssets(root,commit,[report],root);
 }
 try{
  await verify(wires);
  for(const mutation of ['missing-term','extra-term','posting-order','record-context'] as const){
   const original=JSON.parse(wires[0]!) as {entries:unknown;sparseMaps:unknown;scoreMasks:unknown;postingDeltas:unknown;columnarMaps:unknown;records:SearchResult[]};
   const entries=decodeSearchEntries(original.entries,original.sparseMaps,4,original.scoreMasks,original.postingDeltas,original.columnarMaps);
   const rows=entries['1.map'] as [string,(number[]|null)[]][];
   if(mutation==='missing-term'){const at=rows.findIndex(row=>row[0]==='rare_term');assert.ok(at>=0);rows.splice(at,1);}
   if(mutation==='extra-term')rows.push(['invented_product',[[0]]]);
   if(mutation==='posting-order'){const slot=rows.flatMap(row=>row[1]).find(slot=>slot&&slot.length>1)!;slot.reverse();}
   if(mutation==='record-context')original.records[0]!.description+=' silently altered';
   const changed=[JSON.stringify({...encodeSearchEntries(entries,4),records:original.records}),...wires.slice(1)];
   await assert.rejects(verify(changed),/Search reference|Unexpected search reference/,mutation);
  }
  fs.writeFileSync(path.join(root,'en-US.json.gz'),gzipSync(JSON.stringify({...reference,sourceCommit:'b'.repeat(40)})));
  await assert.rejects(verify(wires),/reference source identity/);
  fs.unlinkSync(path.join(root,'en-US.json.gz'));
  await assert.rejects(verify(wires),/ENOENT/,'Reference absence must fail the production verification gate');
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

test('evaluateDemandSearchWarnings reports metrics reaching 90% of SEARCH_DEMAND_LIMITS and stays silent below threshold', async () => {
  const {layout} = await fixture('en-US');
  assert.deepEqual(evaluateDemandSearchWarnings(layout), []);
  const nearManifest = 'x'.repeat(Math.ceil(SEARCH_DEMAND_LIMITS.manifestBytes * 0.91));
  const synthetic = {
    ...layout,
    manifestText: nearManifest,
    files: [
      {
        payload: layout.files[0]!.payload,
        descriptor: {
          ...layout.files[0]!.descriptor,
          bytes: Math.ceil(SEARCH_DEMAND_LIMITS.fileBytes * 0.92),
          expandedBytes: Math.ceil(SEARCH_DEMAND_LIMITS.expandedBytes * 0.95),
        },
      },
    ],
  };
  const warnings = evaluateDemandSearchWarnings(synthetic);
  const metrics = warnings.map(w => w.metric).sort();
  assert.ok(metrics.includes('manifestBytes'));
  assert.ok(metrics.includes('fileBytes'));
  assert.ok(metrics.includes('expandedBytes'));
  assert.ok(warnings.every(w => w.language === 'en-US' && w.ratio >= 0.9));
  const gzipWarnings = evaluateDemandSearchWarnings(
    {...layout, manifestText: randomBytes(90_000).toString('base64')},
    0.9,
  );
  assert.ok(gzipWarnings.some(w => w.metric === 'manifestGzipBytes'));
});

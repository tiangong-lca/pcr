import test,{after,afterEach} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {createServer} from 'node:http';
import {Worker as Thread} from 'node:worker_threads';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {Index} from 'flexsearch';
import {compileDocsBrowserAssets} from './browser-assets.ts';
import {planDemandSearch} from './search-demand-build.ts';
import {encodeSearchEntries, createSearchTermDictionary, SEARCH_SCORE_SLOTS} from '../lib/search-wire.ts';
import {searchTerms} from '../lib/search-terms.ts';
import {sha256} from './markdown.ts';
import type {SearchResult} from '../lib/types.ts';

const root=fs.mkdtempSync(path.join(tmpdir(),'search-recovery-'));
compileDocsBrowserAssets({outputRoot:root});
fs.copyFileSync(fileURLToPath(import.meta.resolve('flexsearch')),path.join(root,'search-engine.mjs'));
const manifestUrl='/generated/search/en-US/manifest.json';
let assets=new Map<string,Buffer>(),requests:string[]=[],hang:'headers'|'body'|undefined,fastDeadline=false;
const server=createServer((request,response)=>{
 const url=request.url!;requests.push(url);
 response.setHeader('cache-control','no-store');
 if(url===manifestUrl&&hang){if(hang==='body'){response.writeHead(200);response.write('{');}return;}
 const bytes=assets.get(url);response.writeHead(bytes?200:404);response.end(bytes);
});
await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));
const address=server.address();assert.ok(address&&typeof address==='object');
const origin=`http://127.0.0.1:${address.port}`;
type Reply={id:number;results?:SearchResult[];error?:string;errorCode?:string};
class RealWorker {
 static instances:RealWorker[]=[];
 thread:Thread;terminated=false;replies=0;
 onmessage:((event:{data:Reply})=>void)|null=null;
 onerror:(()=>void)|null=null;
 constructor(url:string,options:{type:string}){
  assert.equal(url,'/generated/search-worker.mjs');assert.equal(options.type,'module');
  this.thread=new Thread(new URL('./fixtures/search-recovery-worker.ts',import.meta.url),{workerData:{root,origin,fastDeadline}});
  this.thread.on('message',(data:Reply)=>{this.replies++;this.onmessage?.({data});});
  this.thread.on('error',()=>this.onerror?.());
  RealWorker.instances.push(this);
 }
 postMessage(data:unknown){this.thread.postMessage(data);}
 terminate(){this.terminated=true;void this.thread.terminate();}
}
Reflect.set(globalThis,'Worker',RealWorker);
let moduleId=0;
async function client(){const url=new URL('../lib/search-client.ts',import.meta.url);url.searchParams.set('test',String(++moduleId));return await import(url.href) as typeof import('../lib/search-client.ts');}
async function waitFor(predicate:()=>boolean){for(let n=0;n<500&&!predicate();n++)await new Promise(resolve=>setTimeout(resolve,10));assert.ok(predicate(),'Expected network/Worker progress');}
async function release(source:string){
 const records:SearchResult[]=[{id:'0',type:'page',url:'/wheat/',content:'Wheat '+source,description:'完整记录 '+source},{id:'1',type:'page',url:'/zebra/',content:'Zebra '+source,description:'Another complete record'}];
 const index=new Index({tokenize:'strict',resolution:SEARCH_SCORE_SLOTS,encode:(value:unknown)=>searchTerms(value,'en-US')});
 records.forEach((record,id)=>index.add(id,record.content));
 const entries:Record<string,unknown[]>={};await index.export((key,value)=>{entries[key]=JSON.parse(value) as unknown[];});
 const wire=JSON.stringify({...encodeSearchEntries(entries,4),records});
 const layout=planDemandSearch([wire],source.repeat(40),'en-US');
 return {layout,records,entries};
}
function install(value:Awaited<ReturnType<typeof release>>,roots=true){
 assets=new Map([[manifestUrl,Buffer.from(value.layout.manifestText)],...value.layout.files.map(file=>[file.descriptor.url,file.payload] as [string,Buffer])]);
 if(roots)fs.writeFileSync(path.join(root,'search-roots.mjs'),'export default '+JSON.stringify({'en-US':{sourceCommit:value.layout.manifest.sourceCommit,sha256:sha256(value.layout.manifestText),bytes:Buffer.byteLength(value.layout.manifestText)}})+';\n');
}
afterEach(async()=>{for(const worker of RealWorker.instances)await worker.thread.terminate();RealWorker.instances=[];requests=[];hang=undefined;fastDeadline=false;server.closeAllConnections();});
after(async()=>{await new Promise<void>(resolve=>server.close(()=>resolve()));fs.rmSync(root,{recursive:true,force:true});});
for(const phase of ['headers','body'] as const)test(`shared directory ${phase} stall expires after cancellation and permits a fresh load`,async()=>{
 install(await release('a'));fastDeadline=true;hang=phase;
 const {searchDocuments}=await client(),abort=new AbortController();
 const first=searchDocuments('wheat','en-US',abort.signal),canceled=assert.rejects(first,{name:'AbortError'});
 await waitFor(()=>requests.includes(manifestUrl));abort.abort();await canceled;
 await assert.rejects(searchDocuments('zebra','en-US'),/abort|timeout/i);
 assert.equal(requests.filter(url=>url===manifestUrl).length,1,'Concurrent queries share the independently timed initialization');
 hang=undefined;
 assert.equal((await searchDocuments('wheat','en-US'))[0]?.content,'Wheat a');
 assert.equal(requests.filter(url=>url===manifestUrl).length,2,'Timeout must clear even a canceled first initialization');
});
test('a canceled sole waiter cannot retain the timed-out shared directory promise',async()=>{
 install(await release('a'));fastDeadline=true;hang='headers';
 const {searchDocuments}=await client(),abort=new AbortController();
 const canceled=assert.rejects(searchDocuments('wheat','en-US',abort.signal),{name:'AbortError'});
 await waitFor(()=>requests.includes(manifestUrl));abort.abort();await canceled;
 await waitFor(()=>RealWorker.instances[0]!.replies===1);
 hang=undefined;
 assert.equal((await searchDocuments('wheat','en-US'))[0]?.content,'Wheat a');
 assert.equal(requests.filter(url=>url===manifestUrl).length,2);
});
test('an open client recovers from removed A shards and B directory with one fresh Worker',async()=>{
 const a=await release('a'),b=await release('b');install(a);
 const {searchDocuments}=await client();assert.deepEqual(await searchDocuments('not-present','en-US'),[]);
 install(b);
 const results=await Promise.all([searchDocuments('wheat','en-US'),searchDocuments('zebra','en-US')]);
 assert.deepEqual(results,[[b.records[0]],[b.records[1]]]);
 assert.equal(RealWorker.instances.length,2,'Concurrent callers coalesce into one replacement realm');
 assert.equal(RealWorker.instances[0]?.terminated,true);
});
test('an incomplete release fails integrity after one automatic retry and can recover on a later call',async()=>{
 const a=await release('a'),b=await release('b');install(a);
 const {searchDocuments}=await client();await searchDocuments('not-present','en-US');
 install(b,false);
 await assert.rejects(searchDocuments('wheat','en-US'),/integrity mismatch/);
 assert.equal(RealWorker.instances.length,2,'No unbounded automatic retry loop');
 install(b);
 assert.deepEqual(await searchDocuments('wheat','en-US'),[b.records[0]]);
 assert.equal(RealWorker.instances.length,3);
});
test('v5 global dictionaries larger than the v15 limit remain readable within legacy budgets',async()=>{
 const fixture=await release('a');
 const dictionary=[...createSearchTermDictionary([fixture.entries]),...Array.from({length:45_000},(_,i)=>'product'+String(i).padStart(6,'0'))];
 const url='/generated/search/en-US/legacy.json';
 const payload=Buffer.from(JSON.stringify({...encodeSearchEntries(fixture.entries,5,dictionary),records:fixture.records}));
 const manifest=Buffer.from(JSON.stringify({schemaVersion:5,language:'en-US',shards:[{url}],termDictionary:dictionary}));
 assert.ok(manifest.length>512_000&&manifest.length+payload.length<20_000_000);
 assert.ok(gzipSync(manifest).length+gzipSync(payload).length<4_000_000);
 assets=new Map([[manifestUrl,manifest],[url,payload]]);
 const {searchDocuments}=await client();assert.deepEqual(await searchDocuments('wheat','en-US'),[fixture.records[0]]);
});
test('v15 directories still fail above 512 KB without entering a release retry loop',async()=>{
 const value=await release('a');install(value);
 assets.set(manifestUrl,Buffer.from(value.layout.manifestText+' '.repeat(512_000)));
 const {searchDocuments}=await client();await assert.rejects(searchDocuments('wheat','en-US'),/byte limit/);
 assert.equal(RealWorker.instances.length,1);
});

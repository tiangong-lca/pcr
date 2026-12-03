/** Real emitted Worker audit, with independent original native indexes as the oracle. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'node:http';
import {gunzipSync} from 'node:zlib';
import {chromium, firefox, webkit} from 'playwright';
import {Index} from 'flexsearch';
import {readSearchManifest} from '../lib/search-pack.ts';
import {decodeSearchEntries, SEARCH_SCORE_SLOTS} from '../lib/search-wire.ts';
import {readDemandManifest, demandObject, SEARCH_DEMAND_LIMITS} from '../lib/search-demand.ts';
import {searchTerms} from '../lib/search-terms.ts';
import type {SearchResult} from '../lib/types.ts';
const root=path.resolve(process.argv[2]??'packages/pcr-docs/out');
const references=path.resolve(process.argv[3]??'packages/pcr-docs/.generated/search-reference');
const report=path.resolve(process.argv[4]??'.reports/search-demand-browser.json');
interface Native {index: Index; records: Map<string,SearchResult>}
const queries:Record<string,string[]>={'en-US':['wheat','water','allocation','carbon dioxide','01111','pcr_rule_boundary'],'zh-CN':['小麦','水','分配','二氧化碳','珊瑚','01111']};
const natives=new Map<string,Native[]>(),totals=new Map<string,number>(),versions=new Map<string,number>();
for(const language of Object.keys(queries)){
 const raw:unknown=JSON.parse(fs.readFileSync(path.join(root,'generated/search',language,'manifest.json'),'utf8'));
 const manifest=demandObject(raw)&&raw.schemaVersion===15?readDemandManifest(raw,language):readSearchManifest(raw,language);
 versions.set(language,manifest.schemaVersion);
 totals.set(language,manifest.files.length);
 const reference:unknown=JSON.parse(gunzipSync(fs.readFileSync(path.join(references,language+'.json.gz'))).toString('utf8'));
 assert.ok(demandObject(reference)&&reference.sourceCommit===manifest.sourceCommit&&Array.isArray(reference.wires));
 const indexes:Native[]=[],terms=new Set<string>();
 for(const wire of reference.wires){
  assert.equal(typeof wire,'string');const data:unknown=JSON.parse(String(wire));assert.ok(demandObject(data)&&Array.isArray(data.records));
  const entries=decodeSearchEntries(data.entries,data.sparseMaps,4,data.scoreMasks,data.postingDeltas,data.columnarMaps);
  const index=new Index({tokenize:'strict',resolution:SEARCH_SCORE_SLOTS,encode:(value:unknown)=>searchTerms(value,language)});
  for(const [key,value]of Object.entries(entries))index.import(key,JSON.stringify(value));
  for(const row of entries['1.map']??[])if(Array.isArray(row)&&typeof row[0]==='string')terms.add(row[0]);
  indexes.push({index,records:new Map((data.records as SearchResult[]).map(record=>[record.id,record]))});
 }
 const uuid=[...terms].find(term=>/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/u.test(term));
 const rule=[...terms].find(term=>/[a-z]+_[a-z]+/u.test(term));
 if(uuid)queries[language]!.push(uuid);if(rule)queries[language]!.push(rule);
 natives.set(language,indexes);
}
function expected(language:string,query:string):SearchResult[]{
 const results:SearchResult[]=[],seen=new Set<string>();
 for(const {index,records}of natives.get(language)!)for(const hit of index.search(query,{limit:30})){
  const record=records.get(String(hit));if(record&&!seen.has(record.url)){seen.add(record.url);results.push(record);}
 }
 // Independent copy of the shipped pre-v15 ranking, deliberately not the new query helper.
 const normalized=query.trim().toLowerCase();
 const rank=(title:string)=>{const value=title.toLowerCase();return(value===normalized?100:value.startsWith(normalized)?50:value.includes(normalized)?20:0)-value.length/10000;};
 return results.sort((a,b)=>rank(b.content)-rank(a.content)||a.content.localeCompare(b.content,language)).slice(0,30);
}
let requests:{url:string;bytes:number}[]=[];
const server=createServer((request,response)=>{
 const pathname=new URL(request.url??'/', 'http://localhost').pathname;
 if(pathname==='/'){response.setHeader('content-type','text/html');response.end('<title>Search transport audit</title>');return;}
 const file=path.resolve(root,'.'+pathname);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){response.writeHead(404);response.end();return;}
 const bytes=fs.readFileSync(file);requests.push({url:pathname,bytes:bytes.length});
 response.setHeader('content-type',file.endsWith('.mjs')?'text/javascript':file.endsWith('.json')?'application/json':'application/octet-stream');
 response.setHeader('cache-control','no-store');response.end(bytes);
});
await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));
const address=server.address();assert.ok(address&&typeof address==='object');
const origin=`http://127.0.0.1:${address.port}`,results:unknown[]=[];
try{
 for(const [engine,type]of Object.entries({chromium,firefox,webkit})){
  const browser=await type.launch();
  try{for(const [language,languageQueries]of Object.entries(queries))for(const query of languageQueries){
   const page=await browser.newPage();await page.goto(origin);requests=[];
   const oracle=expected(language,query);
   for(const temperature of ['cold','warm']){
    requests=[];
    const reply=await page.evaluate(async({query,language,temperature})=>{
     const holder=globalThis as typeof globalThis & {auditWorker?:Worker};
     if(temperature==='cold')holder.auditWorker=new Worker('/generated/search-worker.mjs',{type:'module'});
     const worker=holder.auditWorker!;const start=performance.now();
     return new Promise<{elapsedMs:number;results?:unknown;error?:string}>((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(Error('Worker audit timed out')),120_000);
      worker.onerror=event=>{clearTimeout(timeout);reject(Error(event.message));};
      worker.onmessage=({data}:{data:{results?:unknown;error?:string}})=>{clearTimeout(timeout);resolve({...data,elapsedMs:performance.now()-start});};
      worker.postMessage({id:1,query,language});
     });
    },{query,language,temperature});
    assert.equal(reply.error,undefined,`${engine}/${language}/${query}`);assert.deepEqual(reply.results,oracle,`${engine}/${language}/${query}`);
    const files=requests.filter(request=>request.url.endsWith('.bin')||/\/pack-[^/]+\.json$/u.test(request.url));
    if(versions.get(language)===15){assert.ok(files.length<=SEARCH_DEMAND_LIMITS.queryFiles);assert.ok(files.reduce((sum,file)=>sum+file.bytes,0)<=SEARCH_DEMAND_LIMITS.queryBytes);}
    if(temperature==='warm')assert.equal(requests.length,0,'warm query must not fetch again');
    if(versions.get(language)===15)assert.ok(!requests.some(request=>request.url.endsWith('.wasm')),'v15 needs no Brotli WASM');
    results.push({engine,language,version:versions.get(language),query,temperature,hits:oracle.length,elapsedMs:reply.elapsedMs,requests:requests.length,dataFiles:files.length,dataBytes:files.reduce((sum,file)=>sum+file.bytes,0),allBytes:requests.reduce((sum,file)=>sum+file.bytes,0),totalStaticFiles:totals.get(language)});
   }
   await page.close();
  }}finally{await browser.close();}
 }
 fs.mkdirSync(path.dirname(report),{recursive:true});fs.writeFileSync(report,JSON.stringify({schemaVersion:1,results},null,2)+'\n');console.log(`Verified ${results.length} cold/warm native browser queries: ${report}`);
}finally{await new Promise<void>((resolve,reject)=>server.close(error=>error?reject(error):resolve()));}

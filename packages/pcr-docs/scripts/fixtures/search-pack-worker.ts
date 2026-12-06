import {readFileSync} from "node:fs";
import {encodeBrotliSearchPack,decodeBrotliSearchPack} from "../search-brotli.ts";
import assert from "node:assert/strict";
import path from "node:path";
import {pathToFileURL} from "node:url";
import {createHash} from "node:crypto";
import {gzipSync} from "node:zlib";
import {Index} from "flexsearch";
import {searchTerms} from "../../lib/search-terms.ts";
import {normalizeSearchWire} from "../../lib/search-sorted.ts";
import {decodeSearchEntries,encodeSearchEntries,createSearchTermDictionary} from "../../lib/search-wire.ts";
import {packSearchShards,unpackSearchFile,searchUtf8,type SearchPhysicalFile,type SearchManifest} from "../../lib/search-pack.ts";
import type {SearchResult} from "../../lib/types.ts";
const output=process.argv[2],scenario=process.argv[3];assert.ok(output&&scenario);
const language=scenario==="chinese"?"zh-CN":"en-US";
const root=`/generated/search/${language}/`,sourceCommit="a".repeat(40);
const requestedVersion=Number(process.argv[4]??6);assert.ok(requestedVersion===5||requestedVersion===6||requestedVersion===7||requestedVersion===8||requestedVersion===9||requestedVersion===10||requestedVersion===11||requestedVersion===12||requestedVersion===13||requestedVersion===14);
const version:5|6|7|8|9|10|11|12|13|14=requestedVersion;
const makePack=(wires:string[])=>{const packed=packSearchShards(wires,sourceCommit,language,0,version===11||version===12||version===13||version===14?8:version===10?9:version);return version>=11?encodeBrotliSearchPack(packed,8,true,version>=12,version>=13,version===14):version===10?encodeBrotliSearchPack(packed,9):packed;};
const digest=(bytes:Uint8Array)=>"sha256:"+createHash("sha256").update(bytes).digest("hex");
let decoderFailures=scenario==="decoder-retry"?1:0;
const responses=new Map<string,string>(),requests:string[]=[],imported:[string,string][]=[];
type Reply={id?:number;results?:SearchResult[];error?:string};
const replies:Reply[]=[];
const scope:{onmessage?:(event:MessageEvent<unknown>)=>Promise<void>;postMessage:(reply:Reply)=>void}={postMessage:reply=>{replies.push(reply);}};
Reflect.set(globalThis,"self",scope);
let release:(()=>void)|undefined,gate:Promise<void>|undefined;
Reflect.set(globalThis,"fetch",async(input:string|URL)=>{const url=String(input);if(url.endsWith("brotli_dec_wasm_bg.wasm")){if(decoderFailures-->0)return new Response("",{status:503});return new Response(readFileSync(new URL(url)));}requests.push(url);if(gate&&url.endsWith("manifest.json"))await gate;const body=responses.get(url);return new Response(body??"",{status:body===undefined?404:200});});
const engine:unknown=await import(pathToFileURL(path.join(output,"search-engine.mjs")).href);
assert.ok(engine&&typeof engine==="object"&&"Index"in engine&&typeof engine.Index==="function");
const prototype=engine.Index.prototype as {import:(key:string,payload:string)=>void},original=prototype.import;
prototype.import=function(key,payload){imported.push([key,payload]);return original.call(this,key,payload);};
const doc=(id:number,content:string,url="/fixture/"+id,description="scope"):SearchResult=>({id:String(id),type:"page",url,content,description,breadcrumbs:[]});
const nativeEntries:[string,string][]=[];
async function wire(records:SearchResult[]):Promise<string>{
 const index=new Index({tokenize:"strict",resolution:9,encode:(value:unknown)=>searchTerms(value,language)});
 for(const record of records)index.add(Number(record.id),language==="zh-CN"?"运输 仓储 劳务":scenario==="channels"||(scenario==="large-subsets"&&Number(record.id)%2===1)?"wheat "+Array.from({length:200},(_,i)=>"channelterm"+i).join(" "):"wheat");
 const entries:Record<string,unknown[]>={};await index.export((key,payload)=>{nativeEntries.push([key,payload]);entries[key]=JSON.parse(payload) as unknown[];});
 return JSON.stringify({...encodeSearchEntries(entries,4),records});
}
async function install(groups:SearchResult[][]){
 nativeEntries.length=0;const originalWires=await Promise.all(groups.map(wire));
 const wires=version===14?originalWires.map(normalizeSearchWire):originalWires;
 if(version===14){
  // V14 normalizes term-key order; the emitted engine must import the exact normalized native exports.
  nativeEntries.length=0;
  for(const wire of wires){
   const value=JSON.parse(wire) as {entries:unknown;sparseMaps:unknown;scoreMasks:unknown;postingDeltas:unknown;columnarMaps:unknown};
   const entries=decodeSearchEntries(value.entries,value.sparseMaps,4,value.scoreMasks,value.postingDeltas,value.columnarMaps);
   for(const [key,data]of Object.entries(entries))nativeEntries.push([key,JSON.stringify(data)]);
  }
 }
 const payload=makePack(wires),bytes=searchUtf8(payload);
 if(scenario==="large-subsets"){
  const envelope=JSON.parse(payload) as {data:string;codedBytes:number};
  const decoded=JSON.parse(Buffer.from(decodeBrotliSearchPack(Buffer.from(envelope.data,"base64"),envelope.codedBytes)).toString()) as {numericColumns:[unknown,unknown,unknown,unknown,(string|{bits:number})[]]};
  assert.ok(decoded.numericColumns[4].some(tail=>typeof tail!=="string"&&tail.bits>53),"exercise encoded tails for the 128-record shard in the emitted Worker");
 }
 if((version===7||version===8)&&scenario==="channels"){
  const packed:unknown=JSON.parse(payload);assert.ok(packed&&typeof packed==="object"&&"numericColumns"in packed&&Array.isArray(packed.numericColumns)&&Array.isArray(packed.numericColumns[0])&&packed.numericColumns[0].length>0,"real FlexSearch cutoff corpus must exercise numeric channels");
  assert.equal(packed.numericColumns.length,version===8?5:4);
 }
 const file:SearchPhysicalFile={url:root+"pack-000.json",bytes:bytes.length,gzipBytes:gzipSync(bytes,{level:9}).length,sha256:digest(bytes),firstLogicalShard:0,logicalShardCount:wires.length,records:groups.reduce((sum,records)=>sum+records.length,0),logicalShards:wires.map((wire,i)=>({wireBytes:searchUtf8(wire).length,wireSha256:digest(searchUtf8(wire)),records:groups[i]!.length}))};
 const manifest:SearchManifest={schemaVersion:version,sourceCommit,language,logicalShardCount:wires.length,files:[file]};responses.set(file.url,payload);responses.set(root+"manifest.json",JSON.stringify(manifest));return{payload,manifest};
}
if(scenario==="chinese")await install([[doc(0,"仓储服务", "/运输/仓储", "完整中文边界😀")],[doc(0,"劳务", "/劳务", "状态、单位和说明保持完整")]]);
else if(scenario==="cutoff"||scenario==="channels")await install([Array.from({length:30},(_,i)=>doc(i,"Wheat product "+i)),[doc(0,"Wheat","/exact")]]);
else if(scenario==="large-subsets")await install([Array.from({length:128},(_,i)=>doc(i,"Wheat product "+i)),[doc(0,"Wheat","/exact")]]);
else if(scenario==="duplicates")await install([[doc(0,"Wheat earlier","/same","first full record"),doc(1,"Wheat local","/first")],[doc(0,"Wheat","/same","later exact must not replace"),doc(1,"Wheat second","/second")]]);
else if(scenario.startsWith("legacy-")){
 const version=Number(scenario.slice(-1)),records=[doc(0,"Wheat")];
 // Historical wire literals deliberately do not call the current encoder.
 const literals=[String.raw`{"entries":{"1.reg":"[0]","1.map":"[[\"wheat\",[[0]]]]"}}`,String.raw`{"entries":{"1.reg":[0],"1.map":[["wheat",[[0]]]]}}`,String.raw`{"entries":{"1.reg":[0],"1.map":[["wheat",1,[[0,[0]]]]]},"sparseMaps":["1.map"]}`,String.raw`{"entries":{"1.reg":[0],"1.map":[["wheat",513,[0]]]},"sparseMaps":["1.map"],"scoreMasks":true,"postingDeltas":true}`];
 let payload:Record<string,unknown>;
 let termDictionary:string[]|undefined;
 if(version===5){
  const entries={"1.reg":[0],"1.map":[["wheat",[[0]]]]};
  termDictionary=createSearchTermDictionary([entries]);
  payload={...encodeSearchEntries(entries,5,termDictionary),records};
 }else {payload=JSON.parse(literals[version-1]!) as Record<string,unknown>;payload.records=records;}
 responses.set(root+"old.json",JSON.stringify(payload));responses.set(root+"manifest.json",JSON.stringify({schemaVersion:version,language:"en-US",shards:[{url:root+"old.json"}],...(termDictionary?{termDictionary}:{})}));
}else await install([[doc(0,"Wheat first")],[doc(0,"Wheat second","/second")]]);
await import(pathToFileURL(path.join(output,"search-worker.mjs")).href);
assert.equal(requests.length,0);
let sequence=0;
async function query():Promise<Reply>{assert.ok(scope.onmessage);await scope.onmessage(new MessageEvent("message",{data:{id:++sequence,query:language==="zh-CN"?"仓储":"wheat",language}}));return replies.at(-1)!;}
function valid(reply:Reply){assert.equal(reply.error,undefined);assert.ok(reply.results);return reply.results;}
if(scenario==="decoder-retry"){
 const failed=await query();assert.ok(failed.error);assert.equal(failed.results,undefined);assert.equal(imported.length,0);assert.equal(valid(await query()).length,2);
}else if(scenario.startsWith("brotli-")){
 const manifest=JSON.parse(responses.get(root+"manifest.json")!) as SearchManifest,originalManifest=JSON.stringify(manifest),payload=responses.get(root+"pack-000.json")!;
 const envelope=JSON.parse(payload) as {data:string;innerBytes:number};
 if(scenario==="brotli-overflow")envelope.innerBytes=1;
 if(scenario==="brotli-truncated")envelope.data=envelope.data.slice(0,-4);
 if(scenario==="brotli-trailing")envelope.data=Buffer.concat([Buffer.from(envelope.data,"base64"),Buffer.from([0])]).toString("base64");
 const changed=JSON.stringify(envelope),file=manifest.files[0]!;file.bytes=searchUtf8(changed).length;file.sha256=digest(searchUtf8(changed));file.gzipBytes=gzipSync(changed,{level:9}).length;
 responses.set(root+"manifest.json",JSON.stringify(manifest));responses.set(root+"pack-000.json",changed);
 const failed=await query();assert.ok(failed.error);assert.equal(failed.results,undefined);assert.equal(imported.length,0);
 responses.set(root+"manifest.json",originalManifest);responses.set(root+"pack-000.json",payload);assert.equal(valid(await query()).length,2);
}else if(scenario==="chinese"){const result=valid(await query());assert.equal(result.length,2);assert.equal(result.find(record=>record.url==="/运输/仓储")!.description,"完整中文边界😀");assert.deepEqual(imported,nativeEntries);}
else if(scenario==="cutoff"||scenario==="channels"||scenario==="large-subsets"){const result=valid(await query());assert.equal(result.length,30);assert.equal(result[0]!.url,"/exact");assert.deepEqual(imported,nativeEntries);}
else if(scenario==="duplicates"){const result=valid(await query());assert.equal(result.length,3);assert.equal(result.find(record=>record.url==="/same")!.description,"first full record");assert.ok(result.some(record=>record.url==="/first"));assert.ok(result.some(record=>record.url==="/second"));assert.deepEqual(imported,nativeEntries);}
else if(scenario==="late-retry"||scenario==="late-import-retry"||scenario==="identity"){
 const manifest=JSON.parse(responses.get(root+"manifest.json")!) as SearchManifest;const originalManifest=JSON.stringify(manifest),payload=responses.get(root+"pack-000.json")!;
 if(scenario==="late-retry")manifest.files[0]!.logicalShards[1]!.wireSha256="sha256:"+"0".repeat(64);
 else if(scenario==="late-import-retry"){
  const restored=await unpackSearchFile(manifest,manifest.files[0]!,searchUtf8(payload),digest,decodeBrotliSearchPack);
  const late=restored[1]!;late.entries={"1.map":[null]};late.sparseMaps=[];delete late.columnarMaps;
  const wires=restored.map(value=>JSON.stringify(value)),changed=makePack(wires),file=manifest.files[0]!;
  file.bytes=searchUtf8(changed).length;file.sha256=digest(searchUtf8(changed));file.gzipBytes=gzipSync(changed,{level:9}).length;
  file.logicalShards=wires.map((wire,i)=>({wireBytes:searchUtf8(wire).length,wireSha256:digest(searchUtf8(wire)),records:(restored[i]!.records as unknown[]).length}));responses.set(root+"pack-000.json",changed);
 }else responses.set(root+"pack-000.json",payload+" ");
 responses.set(root+"manifest.json",JSON.stringify(manifest));const failed=await query();assert.ok(failed.error);assert.equal(failed.results,undefined);
 responses.set(root+"manifest.json",originalManifest);responses.set(root+"pack-000.json",payload);assert.equal(valid(await query()).length,2);assert.equal(requests.filter(url=>url.endsWith("pack-000.json")).length,2);
}else if(scenario==="mixed-format"){
 const locator=root+"manifest.json",original=responses.get(locator)!;
 const manifest=JSON.parse(original) as SearchManifest;
 for(const foreign of [{shards:[]},{termDictionary:[]}]){
  responses.set(locator,JSON.stringify({...manifest,...foreign}));
  const failed=await query();assert.ok(failed.error);assert.equal(failed.results,undefined);
 }
 assert.equal(requests.filter(url=>url.endsWith("pack-000.json")).length,0);
 responses.set(locator,original);assert.equal(valid(await query()).length,2);
}else if(scenario==="lazy"){
 gate=new Promise<void>(resolve=>{release=resolve;});const first=query(),second=query();assert.equal(requests.length,1);assert.ok(release);release();await Promise.all([first,second]);assert.ok(replies.every(reply=>!reply.error));assert.equal(requests.filter(url=>url.endsWith("pack-000.json")).length,1);assert.deepEqual(imported,nativeEntries);
}else assert.equal(valid(await query())[0]!.content,"Wheat");
process.stdout.write("PASS "+scenario+"\n");

import {DemandSearchSession} from "./search-demand-client.ts";
import {SearchAssetUnavailableError, SearchQueryLimitError, SEARCH_DEMAND_LIMITS, boundedSearchBytes, demandDigest, readDemandManifest} from "./search-demand.ts";
import {decodeBrotliSearchPack} from "./search-brotli.ts";
import { readSearchManifest, unpackSearchFile, searchUtf8, SEARCH_RAW_LIMIT } from "./search-pack.ts";
import { searchTerms } from "./search-terms.ts";
import { decodeSearchEntries, readSearchTermDictionary, SEARCH_SCORE_SLOTS } from "./search-wire.ts";
import type {SearchResult} from "./types.ts";
interface SearchIndex {import(key:string,payload:string):void;search(query:string,options:{limit:number}):(string|number)[]}
interface SearchShard {index:SearchIndex;records:Map<string,SearchResult>}
const scope=self as DedicatedWorkerGlobalScope;
const engineUrl="./search-engine.mjs";
function record(value:unknown):value is Record<string,unknown> {return value!==null&&typeof value==="object"&&!Array.isArray(value);}
function searchRecord(value:unknown):value is SearchResult {
 return record(value)&&typeof value.id==="string"&&value.type==="page"&&typeof value.url==="string"&&typeof value.content==="string"&&typeof value.description==="string"
 &&(value.breadcrumbs===undefined||Array.isArray(value.breadcrumbs)&&value.breadcrumbs.every((item:unknown)=>typeof item==="string"));
}
async function createIndex(language:string):Promise<SearchIndex> {
 const engine:unknown=await import(engineUrl);
 if(!record(engine)||typeof engine.Index!=="function")throw new Error("Search engine is unavailable.");
 const index:unknown=Reflect.construct(engine.Index,[{tokenize:"strict",resolution:SEARCH_SCORE_SLOTS,encode:(value:unknown)=>searchTerms(value,language)}]);
 if(!record(index)||typeof index.import!=="function"||typeof index.search!=="function")throw new Error("Invalid search engine.");
 const importEntry=index.import,search=index.search;
 return {import(key,payload){importEntry.call(index,key,payload);},search(query,options){const result:unknown=search.call(index,query,options);if(!Array.isArray(result)||!result.every((hit:unknown)=>typeof hit==="string"||typeof hit==="number"&&Number.isFinite(hit)))throw new Error("Invalid search results.");return result;}};
}
async function importShard(data:unknown,version:1|2|3|4,language:string):Promise<SearchShard>{
  if(!record(data)||!record(data.entries)||!Array.isArray(data.records)||!data.records.every(searchRecord))throw new Error("Invalid serialized search data.");
  if(Object.hasOwn(data,"joinedTerms")||Object.hasOwn(data,"dictionaryTerms"))throw new Error("Invalid serialized search data.");
  if(version!==3&&version!==4&&Object.hasOwn(data,"sparseMaps"))throw new Error("Invalid serialized search data.");
  if(version!==4&&(Object.hasOwn(data,"scoreMasks")||Object.hasOwn(data,"postingDeltas")||Object.hasOwn(data,"columnarMaps")))throw new Error("Invalid serialized search data.");
  const entries=(version===3||version===4)?decodeSearchEntries(data.entries,data.sparseMaps,version,data.scoreMasks,data.postingDeltas,data.columnarMaps):data.entries;
  const index=await createIndex(language);
  for(const [key,payload]of Object.entries(entries)){
   let serialized:string;
   if(version===1){if(typeof payload!=="string")throw new Error("Invalid serialized search data.");serialized=payload;}
   else{if(!Array.isArray(payload))throw new Error("Invalid serialized search data.");serialized=JSON.stringify(payload);}
   index.import(key,serialized);
  }
  return {index,records:new Map(data.records.map(record=>[record.id,record]))};
}
class SearchVersionMismatchError extends Error { readonly code = "SEARCH_VERSION_MISMATCH"; }
let loaded:Promise<SearchShard[] | DemandSearchSession>|undefined;
async function load(language:string):Promise<SearchShard[] | DemandSearchSession> {
 // This shared initialization has its own deadline, independent of any one query cancellation.
 const response=await fetch(`/generated/search/${encodeURIComponent(language)}/manifest.json`, {signal:AbortSignal.timeout(15_000)});
 if(!response.ok)throw new Error("Search index is unavailable.");
 const manifestBytes=await boundedSearchBytes(response.body, SEARCH_RAW_LIMIT);
 const manifestText=new TextDecoder("utf-8", {fatal:true}).decode(manifestBytes);
 const manifest:unknown=JSON.parse(manifestText);
 if(record(manifest)&&manifest.schemaVersion===15){
  if(manifestBytes.length>SEARCH_DEMAND_LIMITS.manifestBytes)throw Error("Search response exceeds its byte limit.");
  const rootsUrl="./search-roots.mjs", roots:unknown=await import(rootsUrl);
  if(!record(roots)||!record(roots.default)||!record(roots.default[language]))throw Error("Search root is unavailable.");
  const root=roots.default[language];
  if(root.sha256!==await demandDigest(searchUtf8(manifestText))||root.bytes!==searchUtf8(manifestText).length||root.sourceCommit!==manifest.sourceCommit)throw new SearchVersionMismatchError("Search manifest integrity mismatch.");
  return new DemandSearchSession(readDemandManifest(manifest,language),()=>createIndex(language));
 }
 if(record(manifest)&&(manifest.schemaVersion===5||manifest.schemaVersion===6||manifest.schemaVersion===7||manifest.schemaVersion===8||manifest.schemaVersion===9||manifest.schemaVersion===10||manifest.schemaVersion===11||manifest.schemaVersion===12)&&Object.hasOwn(manifest,"files")){
  if(Object.hasOwn(manifest,"shards")||Object.hasOwn(manifest,"termDictionary"))throw new Error("Invalid search manifest.");
  const parsed=readSearchManifest(manifest,language);
  if(searchUtf8(manifestText).byteLength+parsed.files.reduce((sum,file)=>sum+file.bytes,0)>SEARCH_RAW_LIMIT)throw new Error("Invalid search transport.");
  const shards:SearchShard[]=[];
  const digest=async(bytes:Uint8Array)=>"sha256:"+Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes.slice().buffer)),byte=>byte.toString(16).padStart(2,"0")).join("");
  for(const file of parsed.files){
   const response=await fetch(file.url);if(!response.ok)throw new Error("Search shard is unavailable.");
   const members=await unpackSearchFile(parsed,file,new Uint8Array(await response.arrayBuffer()),digest,decodeBrotliSearchPack);
   for(const data of members)shards.push(await importShard(data,4,language));
  }
  return shards;
 }
 if(!record(manifest)||(manifest.schemaVersion!==1&&manifest.schemaVersion!==2&&manifest.schemaVersion!==3&&manifest.schemaVersion!==4&&manifest.schemaVersion!==5)||manifest.language!==language||!Array.isArray(manifest.shards)||Object.hasOwn(manifest,"files"))throw new Error("Invalid search manifest.");
 if(manifest.schemaVersion!==5&&Object.hasOwn(manifest,"termDictionary"))throw new Error("Invalid serialized search data.");
 const dictionary=Object.hasOwn(manifest,"termDictionary")?readSearchTermDictionary(manifest.termDictionary):undefined;
 const packed=new Map<string,Set<number>>();
 for(const item of manifest.shards)if(record(item)&&Object.hasOwn(item,"entry")){
  if(manifest.schemaVersion!==5||typeof item.url!=="string"||!item.url.startsWith("/generated/search/")||typeof item.entry!=="number"||!Number.isSafeInteger(item.entry)||item.entry<0||typeof item.records!=="number"||!Number.isSafeInteger(item.records)||item.records<0)throw new Error("Invalid search shard.");
  const entries=packed.get(item.url)??new Set<number>();
  if(entries.has(item.entry))throw new Error("Invalid search shard.");
  entries.add(item.entry);packed.set(item.url,entries);
 }
 for(const entries of packed.values())for(const entry of entries)if(entry>=entries.size)throw new Error("Invalid search shard.");
 const payloads=new Map<string,unknown>(),shards:SearchShard[]=[];
 for(const item of manifest.shards){
  if(!record(item)||typeof item.url!=="string"||!item.url.startsWith("/generated/search/"))throw new Error("Invalid search shard.");
  if(!payloads.has(item.url)){
   const response=await fetch(item.url);if(!response.ok)throw new Error("Search shard is unavailable.");
   const payload:unknown=await response.json();payloads.set(item.url,payload);
  }
  let data:unknown=payloads.get(item.url);
  if(Object.hasOwn(item,"entry")){
   if(!record(data)||data.schemaVersion!==5||!Array.isArray(data.indexes)||data.indexes.length!==packed.get(item.url)?.size||typeof item.entry!=="number")throw new Error("Invalid serialized search data.");
   data=data.indexes[item.entry];
  }
  if(!record(data)||!record(data.entries)||!Array.isArray(data.records)||!data.records.every(searchRecord))throw new Error("Invalid serialized search data.");
  if(Object.hasOwn(item,"entry")&&data.records.length!==item.records)throw new Error("Invalid serialized search data.");
  if(manifest.schemaVersion!==3&&manifest.schemaVersion!==4&&manifest.schemaVersion!==5&&Object.hasOwn(data,"sparseMaps"))throw new Error("Invalid serialized search data.");
  if(manifest.schemaVersion!==4&&manifest.schemaVersion!==5&&(Object.hasOwn(data,"scoreMasks")||Object.hasOwn(data,"postingDeltas")||Object.hasOwn(data,"columnarMaps")))throw new Error("Invalid serialized search data.");
  if(manifest.schemaVersion!==5&&(Object.hasOwn(data,"joinedTerms")||Object.hasOwn(data,"dictionaryTerms")))throw new Error("Invalid serialized search data.");
  const entries=(manifest.schemaVersion===3||manifest.schemaVersion===4||manifest.schemaVersion===5)?decodeSearchEntries(data.entries,data.sparseMaps,manifest.schemaVersion,data.scoreMasks,data.postingDeltas,data.columnarMaps,data.joinedTerms,dictionary,data.dictionaryTerms):data.entries;
  const index=await createIndex(language);
  for(const [key,payload]of Object.entries(entries)){
   let serialized:string;
   if(manifest.schemaVersion===1){if(typeof payload!=="string")throw new Error("Invalid serialized search data.");serialized=payload;}
   else{if(!Array.isArray(payload))throw new Error("Invalid serialized search data.");serialized=JSON.stringify(payload);}
   index.import(key,serialized);
  }
  shards.push({index,records:new Map(data.records.map(record=>[record.id,record]))});
 }
 return shards;
}
function startLoad(language:string):Promise<SearchShard[] | DemandSearchSession> {
 const attempt=load(language).catch(error=>{if(loaded===attempt)loaded=undefined;throw error;});
 loaded=attempt;return attempt;
}
const activeRequests=new Map<unknown,AbortController>();
scope.onmessage=async ({data}:MessageEvent<unknown>)=>{
 if(record(data)&&Object.hasOwn(data,"cancel")){activeRequests.get(data.cancel)?.abort();return;}
 const id=record(data)?data.id:undefined;
 const controller=new AbortController();
 let attempt:typeof loaded;
 try {
  if(!record(data)||typeof data.query!=="string"||typeof data.language!=="string")throw new Error("Invalid search request.");
  const {query,language}=data;
  activeRequests.set(id,controller);
  attempt=loaded??startLoad(language);
  const shards=await attempt;
  controller.signal.throwIfAborted();
  if(shards instanceof DemandSearchSession){scope.postMessage({id,results:await shards.query(query,controller.signal)});return;}
  const results:SearchResult[]=[],seen=new Set<string>();
  for(const shard of shards)for(const hit of shard.index.search(query,{limit:30})){const record=shard.records.get(String(hit));if(record&&!seen.has(record.url)){seen.add(record.url);results.push(record);}}
  const normalized=query.trim().toLowerCase();
  const rank=(title:string)=>{const value=title.toLowerCase();return(value===normalized?100:value.startsWith(normalized)?50:value.includes(normalized)?20:0)-value.length/10000;};
  results.sort((a,b)=>rank(b.content)-rank(a.content)||a.content.localeCompare(b.content,language));
  scope.postMessage({id,results:results.slice(0,30)});
 }catch(error){
  // Removed content-addressed shards may indicate a release switch. Only a proven
  // directory/root conflict asks the client to recreate its module realm.
  if(error instanceof SearchAssetUnavailableError&&!controller.signal.aborted&&record(data)&&typeof data.language==="string"){
   try{await load(data.language);}catch(refreshError){if(refreshError instanceof SearchVersionMismatchError)error=refreshError;}
  }
  if(!(error instanceof SearchQueryLimitError)&&!controller.signal.aborted&&loaded===attempt)loaded=undefined;
  scope.postMessage({id,error:error instanceof Error?error.message:"Search failed.",...(error instanceof SearchQueryLimitError||error instanceof SearchVersionMismatchError?{errorCode:error.code}:{})});
 }finally{activeRequests.delete(id);}
};

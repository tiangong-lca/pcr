import {assertDemandEquivalence, readDemandReference} from './search-demand-equivalence.ts';
import {readDemandManifest, readDemandTerms, readDemandRecords, recordKey, type DemandTerm, type DemandRecord} from "../lib/search-demand.ts";
import {assertDemandDirectoryBudget} from "./search-demand-build.ts";
import {decodeBrotliSearchPack} from "./search-brotli.ts";
import fs from "node:fs";
import path from "node:path";
import {gzipSync, gunzipSync} from "node:zlib";
import {Index} from "flexsearch";
import {readSearchManifest, unpackSearchFile, SEARCH_RAW_LIMIT, SEARCH_GZIP_LIMIT} from "../lib/search-pack.ts";
import {decodeSearchEntries, SEARCH_SCORE_SLOTS} from "../lib/search-wire.ts";
import {searchTerms} from "../lib/search-terms.ts";
import {isUnknownRecord} from "../../pcr-core/src/types.ts";
import {sha256} from "./markdown.ts";
import type {GenerationReport} from "./generation-report.ts";
/** Verify exported bytes, source binding, accounting and independent logical engine imports. */
export async function verifySearchAssets(out:string, sourceCommit:string, reports:GenerationReport["search"], referenceRoot?:string):Promise<void> {
 for(const report of reports){
  const manifestBytes=fs.readFileSync(path.join(out,`generated/search/${report.language}/manifest.json`));
  const value:unknown=JSON.parse(manifestBytes.toString("utf8"));
  if(isUnknownRecord(value)&&value.schemaVersion===15){
   if(!referenceRoot)throw Error('Search reference root is required for v15 verification');
   await verifyDemandAssets(out,sourceCommit,report,manifestBytes,value,referenceRoot);continue;
  }
  const manifest=readSearchManifest(value,report.language);
  if(manifest.sourceCommit!==sourceCommit||manifest.logicalShardCount!==report.logicalShardCount||JSON.stringify(manifest.files)!==JSON.stringify(report.shards))throw new Error("Search source/report identity mismatch");
  const expected={url:`/generated/search/${report.language}/manifest.json`,bytes:manifestBytes.length,gzipBytes:gzipSync(manifestBytes,{level:9}).length,records:0,sha256:sha256(manifestBytes)};
  if(JSON.stringify(report.manifest)!==JSON.stringify(expected))throw new Error("Search manifest identity mismatch");
  let raw=manifestBytes.length,gzip=expected.gzipBytes,records=0;
  for(const file of manifest.files){
   const bytes=fs.readFileSync(path.join(out,file.url));
   if(gzipSync(bytes,{level:9}).length!==file.gzipBytes)throw new Error("Search physical gzip identity mismatch");
   const shards=await unpackSearchFile(manifest,file,bytes,sha256,decodeBrotliSearchPack);
   for(const shard of shards){
    if(!Array.isArray(shard.records)||!shard.records.every(value=>isUnknownRecord(value)&&typeof value.id==="string"&&value.type==="page"&&typeof value.url==="string"&&typeof value.content==="string"&&typeof value.description==="string"&&(value.breadcrumbs===undefined||Array.isArray(value.breadcrumbs)&&value.breadcrumbs.every((item:unknown)=>typeof item==="string"))))throw new Error("Invalid search records");
    const entries=decodeSearchEntries(shard.entries,shard.sparseMaps,4,shard.scoreMasks,shard.postingDeltas,shard.columnarMaps,shard.joinedTerms,undefined,shard.dictionaryTerms);
    const index=new Index({tokenize:"strict",resolution:SEARCH_SCORE_SLOTS,encode:(value:unknown)=>searchTerms(value,report.language)});
    for(const [key,value]of Object.entries(entries))index.import(key,JSON.stringify(value));
    records+=shard.records.length;
   }
   raw+=bytes.length;gzip+=file.gzipBytes;
  }
  if(raw!==report.rawBytes||gzip!==report.gzipBytes||records!==report.records||raw>SEARCH_RAW_LIMIT||gzip>SEARCH_GZIP_LIMIT)throw new Error("Search physical accounting mismatch or budget exceeded");
 }
}

async function verifyDemandAssets(out:string,sourceCommit:string,report:GenerationReport['search'][number],manifestBytes:Buffer,value:unknown,referenceRoot:string):Promise<void>{
 const manifest=readDemandManifest(value,report.language);
 assertDemandDirectoryBudget(manifestBytes.toString('utf8'));
 if(manifest.sourceCommit!==sourceCommit||manifest.logicalShardCount!==report.logicalShardCount||manifest.records!==report.records||JSON.stringify(manifest.files)!==JSON.stringify(report.shards))throw Error('Search source/report identity mismatch');
 const expected={url:`/generated/search/${report.language}/manifest.json`,bytes:manifestBytes.length,gzipBytes:gzipSync(manifestBytes,{level:9}).length,records:0,sha256:sha256(manifestBytes)};
 if(JSON.stringify(report.manifest)!==JSON.stringify(expected))throw Error('Search manifest identity mismatch');
 const rootsText=fs.readFileSync(path.join(out,'generated/search-roots.mjs'),'utf8');
 if(!rootsText.startsWith('export default ')||!rootsText.endsWith(';\n'))throw Error('Invalid search root module');
 const roots:unknown=JSON.parse(rootsText.slice(15,-2));
 if(!isUnknownRecord(roots)||JSON.stringify(roots[report.language])!==JSON.stringify({sourceCommit,sha256:expected.sha256,bytes:expected.bytes}))throw Error('Search root binding mismatch');
 let raw=manifestBytes.length,gzip=expected.gzipBytes;
 const records=new Set<string>(),references=new Set<string>(),owners=new Set<string>();
 const indexes=new Map<number,Index>();
 const maps=new Map<number,unknown[]>();
 const restoredTerms:DemandTerm[]=[],restoredRecords:DemandRecord[]=[];
 for(const file of manifest.files){
  const bytes=fs.readFileSync(path.join(out,file.url));
  if(bytes.length!==file.bytes||sha256(bytes)!==file.sha256||gzipSync(bytes,{level:9}).length!==file.gzipBytes)throw Error('Search physical identity mismatch');
  const decoded=gunzipSync(bytes,{maxOutputLength:file.expandedBytes});
  if(decoded.length!==file.expandedBytes||sha256(decoded)!==file.expandedSha256)throw Error('Search expanded identity mismatch');
  const data:unknown=JSON.parse(decoded.toString('utf8'));
  if(file.kind==='terms')for(const [term,shard,slots]of readDemandTerms(data,manifest,file)){
   restoredTerms.push([term,shard,slots]);
   const key=shard+':'+term;if(owners.has(key))throw Error('Duplicate search posting ownership');owners.add(key);
   const rows=maps.get(shard)??[];rows.push([term,slots]);maps.set(shard,rows);
   for(const slot of slots)for(const id of slot??[])references.add(recordKey(shard,String(id)));
  }else for(const [shard,record]of readDemandRecords(data,manifest,file)){
   restoredRecords.push([shard,record]);
   const key=recordKey(shard,record.id);if(records.has(key))throw Error('Duplicate search record ownership');records.add(key);
  }
  raw+=bytes.length;gzip+=file.gzipBytes;
 }
 if(records.size!==manifest.records||[...references].some(key=>!records.has(key))||raw!==report.rawBytes||gzip!==report.gzipBytes)throw Error('Search accounting or posting reference mismatch');
 assertDemandEquivalence(manifest,restoredTerms,restoredRecords,readDemandReference(referenceRoot,manifest));
 for(const [shard,map]of maps){const index=new Index({tokenize:'strict',resolution:SEARCH_SCORE_SLOTS,encode:(value:unknown)=>searchTerms(value,report.language)});index.import('1.map',JSON.stringify(map));indexes.set(shard,index);}
}

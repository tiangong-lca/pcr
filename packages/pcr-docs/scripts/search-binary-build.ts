/** Source-only construction of whole-language binary search; never reads local captures. */
import {createHash} from 'node:crypto';
import {brotliCompressSync,constants,gzipSync} from 'node:zlib';
import {encodeSearchChannel,decodeSearchChannel,type SearchChannelModel,SearchChannelCapacityError} from '../lib/search-arithmetic.ts';
import {decodeSearchEntries,encodeSearchEntries} from '../lib/search-wire.ts';
import {normalizeSearchWire,encodeSortedSearchContext} from '../lib/search-sorted.ts';
import {packSearchShards,encodeSearchDisjointTails,SEARCH_RAW_LIMIT,type SearchLogicalIdentity} from '../lib/search-pack.ts';
import {binaryFrame,frontCode,restoreDictionary,boundedText,readBinaryManifest,requireValue,type BinaryManifest,type BinaryAsset,type BinaryFile,type BinaryHeader,type PostingAliases} from '../lib/search-binary.ts';
export interface BinaryLayout {manifest:BinaryManifest;manifestText:string;files:Array<{descriptor:BinaryAsset;payload:Uint8Array}>;rawBytes:number;gzipBytes:number}
const hash=(v:string|Uint8Array)=>'sha256:'+createHash('sha256').update(v).digest('hex');
const gzip=(v:string|Uint8Array)=>gzipSync(v,{level:9}).length;
const bytes=(v:unknown)=>Buffer.from(boundedText(v));
const identity=(wire:string):SearchLogicalIdentity=>({wireBytes:Buffer.byteLength(wire),wireSha256:hash(wire),records:(JSON.parse(wire) as {records:unknown[]}).records.length});
interface Wire {entries:Record<string,unknown[]>;sparseMaps?:string[];scoreMasks?:boolean;postingDeltas?:boolean;columnarMaps?:string[];records:unknown[]}
interface Pack {dictionary:{private:ReturnType<typeof frontCode>;count:number}|ReturnType<typeof frontCode>;numericColumns:unknown[];shards:Array<{records:unknown[]|number;columnarMaps?:string[];entries:Record<string,unknown[]>}>;recordTable?:unknown;[key:string]:unknown}
function rawEntries(w:Wire){return decodeSearchEntries(w.entries,w.sparseMaps,4,w.scoreMasks,w.postingDeltas,w.columnarMaps);}
function reducePostings(wires:string[]):{reduced:string[];aliases:PostingAliases}{const aliases:PostingAliases=[];const reduced=wires.map(w=>{const v=JSON.parse(w) as Wire,entries=rawEntries(v),maps:PostingAliases[number]={};for(const [key,rows]of Object.entries(entries)){if(!/^[1-9][0-9]*\.map$/u.test(key))continue;const seen=new Map<string,string>(),retained:unknown[]=[];maps[key]=[];for(const row of rows){const [term,slots]=row as [string,Array<unknown[]|null>];const signature=JSON.stringify(slots),first=seen.get(signature),count=slots.reduce((n,s)=>n+(s?.length??0),0);if(first!==undefined&&count>=8)maps[key]!.push([term,first]);else{seen.set(signature,term);retained.push(row);}}entries[key]=retained;}aliases.push(maps);return normalizeSearchWire(JSON.stringify({...encodeSearchEntries(entries,4),records:v.records}));});return {reduced,aliases};}
function context(wires:string[],sourceCommit:string,language:string,start:number){const inner=packSearchShards(wires,sourceCommit,language,start,8,true,true);const p=JSON.parse(inner) as {dictionary:string[];numericColumns:string[][];shards:unknown[]};const numericColumns=p.numericColumns.map((c,i)=>i===4?encodeSearchDisjointTails(p):encodeSearchChannel(c,i<2?2:1));const value=encodeSortedSearchContext({...p,dictionary:p.dictionary.join(' '),numericColumns},SEARCH_RAW_LIMIT) as Pack & {dictionary:ReturnType<typeof frontCode>};return {inner,value,terms:restoreDictionary(value.dictionary)};}
function compactRecords(pack:Pack){const rows:Record<string,unknown>[]=[];for(const shard of pack.shards){requireValue(Array.isArray(shard.records));for(const row of shard.records)rows.push(row as Record<string,unknown>);shard.records=shard.records.length;}
 const keys=Object.keys(rows[0]??{});requireValue(rows.every(row=>JSON.stringify(Object.keys(row))===JSON.stringify(keys)));const columns=keys.map(key=>{const values=rows.map(row=>row[key]);if(key!=='description')return {values};return {base:'content',prefix:values.map((v,i)=>{const title=rows[i]!.content;requireValue(typeof v==='string'&&typeof title==='string');let n=0;while(n<v.length&&n<title.length&&v[n]===title[n])n++;return [n,v.slice(n)];})};});pack.recordTable={keys,columns};}
function bestFrame(header:Omit<BinaryHeader,'decodedBytes'|'decodedSha256'>,raw:Uint8Array):Uint8Array{requireValue(raw.length<=SEARCH_RAW_LIMIT);const h={...header,decodedBytes:raw.length,decodedSha256:hash(raw)} as BinaryHeader;let best:Uint8Array|undefined,bestSize=Infinity;
 for(const [window,block]of [[22,0],[22,16],[23,16],[22,18]]as const){const encoded=brotliCompressSync(raw,{params:{[constants.BROTLI_PARAM_QUALITY]:11,[constants.BROTLI_PARAM_LGWIN]:window,...(block?{[constants.BROTLI_PARAM_LGBLOCK]:block,[constants.BROTLI_PARAM_SIZE_HINT]:raw.length}:{})}});const candidate=binaryFrame(h,encoded),size=gzip(candidate);if(size<bestSize){best=candidate;bestSize=size;}}requireValue(best);return best;}
export function buildBinarySearch(wires:readonly string[],sourceCommit:string,language:string):BinaryLayout {
 const original=wires.map(normalizeSearchWire),{reduced,aliases}=reducePostings(original);const identities=original.map(identity),reducedIdentities=reduced.map(identity);const lengths=reduced.map(w=>Buffer.byteLength(w));let prefix=0;const feasible:number[]=[];const total=lengths.reduce((a,b)=>a+b,0);for(let i=1;i<lengths.length;i++){prefix+=lengths[i-1]!;if(i<=256&&lengths.length-i<=256&&prefix<=SEARCH_RAW_LIMIT&&total-prefix<=SEARCH_RAW_LIMIT)feasible.push(i);}
 const cuts=[53,36].filter(c=>feasible.includes(c));if(!cuts.length&&feasible.length)cuts.push(feasible[Math.floor(feasible.length/2)]!);
 const ends=lengths.length<=256&&total<=SEARCH_RAW_LIMIT?[[lengths.length]]:cuts.map(c=>[c,lengths.length]);if(!ends.length)throw new SearchChannelCapacityError();
 const candidates:BinaryLayout[]=[];
 for(const boundaries of ends){let start=0;const groups=boundaries.map(end=>{const c=context(reduced.slice(start,end),sourceCommit,language,start);const group={...c,start,end};start=end;return group;});const sets=groups.map(g=>new Set(g.terms));const common=groups[0]!.terms.filter(t=>sets.every(set=>set.has(t)));const commonSet=new Set(common);
 const files:BinaryLayout['files']=[];
 const asset=(name:string,payload:Uint8Array):BinaryAsset=>{const descriptor={url:`/generated/search/${language}/${name}.bin`,bytes:payload.length,gzipBytes:gzip(payload),sha256:hash(payload)};files.push({descriptor,payload});return descriptor;};
 const dictionary=asset('dictionary',bestFrame({kind:'dictionary',sourceCommit,language},bytes({dictionary:frontCode(common)})));
 const postingAliases=aliases.some(m=>Object.values(m).some(v=>v.length))?asset('aliases',bestFrame({kind:'aliases',sourceCommit,language},bytes(aliases))):undefined;
 const packs:BinaryFile[]=[];
 for(const [index,g]of groups.entries()){const pack=g.value as Pack;pack.dictionary={private:frontCode(g.terms.filter(t=>!commonSet.has(t))),count:g.terms.length};compactRecords(pack);
 const owners:number[]=[];for(const shard of pack.shards)for(const key of shard.columnarMaps??[]){const v=shard.entries[key]!;if(v.length===1&&typeof v[0]==='number')owners[v[0]]=shard.records as number;}
 const models:SearchChannelModel[]=[],orders:Array<1|2>=[];
 for(let i=0;i<4;i++){const oldOrder=i<2?2:1,channel=pack.numericColumns[i],rows=decodeSearchChannel(channel,{remaining:SEARCH_RAW_LIMIT},oldOrder);let selected=channel,size=gzip(boundedText(channel)),model:SearchChannelModel='original',order:1|2=oldOrder;
 for(const kind of ['original','counts','semantic','record']as const)for(const candidateOrder of [1,2]as const){if(kind==='original'&&candidateOrder===oldOrder||kind==='semantic'&&candidateOrder===2)continue;const c=encodeSearchChannel(rows,candidateOrder,kind,owners),cost=gzip(boundedText(c));if(cost<size){selected=c;size=cost;model=kind;order=candidateOrder;}}
 pack.numericColumns[i]=selected;models.push(model);orders.push(order);}
 const payload=bestFrame({kind:'pack',sourceCommit,language,firstLogicalShard:g.start,innerBytes:Buffer.byteLength(g.inner),innerSha256:hash(g.inner),reducedLogicalShards:reducedIdentities.slice(g.start,g.end),models,orders},bytes(pack));
 const descriptor={...asset('pack-'+String(index).padStart(3,'0'),payload),firstLogicalShard:g.start,logicalShardCount:g.end-g.start,logicalShards:identities.slice(g.start,g.end),records:identities.slice(g.start,g.end).reduce((n,s)=>n+s.records,0)};packs.push(descriptor);files[files.length-1]!.descriptor=descriptor;
 }
 const manifest:BinaryManifest={schemaVersion:16,sourceCommit,language,logicalShardCount:wires.length,dictionary,...(postingAliases?{aliases:postingAliases}:{}),files:packs};const manifestText=JSON.stringify(manifest),rawBytes=Buffer.byteLength(manifestText)+files.reduce((n,f)=>n+f.descriptor.bytes,0),gzipBytes=gzip(manifestText)+files.reduce((n,f)=>n+f.descriptor.gzipBytes,0);candidates.push({manifest,manifestText,files,rawBytes,gzipBytes});
 }
 candidates.sort((a,b)=>a.gzipBytes-b.gzipBytes);const chosen=candidates[0]!;if(chosen.rawBytes>SEARCH_RAW_LIMIT||chosen.gzipBytes>4_000_000)throw new SearchChannelCapacityError();readBinaryManifest(chosen.manifest,language);return chosen;
}

export function tryBuildBinarySearch(wires:readonly string[],sourceCommit:string,language:string):BinaryLayout|undefined{try{return buildBinarySearch(wires,sourceCommit,language);}catch(error){if(error instanceof SearchChannelCapacityError)return undefined;throw error;}}

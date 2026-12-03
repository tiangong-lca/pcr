/** Re-run the retained upstream whole-language planner over the exact source wires captured by generation. */
import fs from 'node:fs';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
import {planSearchPacksAsync} from './search-layout.ts';
import {SearchLayoutPool} from './search-layout-pool.ts';
import {demandObject} from '../lib/search-demand.ts';
const references=path.resolve(process.argv[2]??'packages/pcr-docs/.generated/search-reference');
const runtime=path.resolve(process.argv[3]??'packages/pcr-docs/out');
const output=path.resolve(process.argv[4]??'.reports/search-baseline');
if(fs.existsSync(output))throw Error('Baseline evidence destination must be new.');
fs.mkdirSync(path.join(output,'generated'),{recursive:true});
for(const name of fs.readdirSync(path.join(runtime,'generated')))if(/\.(?:mjs|wasm)$/u.test(name))fs.copyFileSync(path.join(runtime,'generated',name),path.join(output,'generated',name));
const pool=new SearchLayoutPool(2),reports:unknown[]=[];
try{
 for(const language of ['en-US','zh-CN']){
  const reference:unknown=JSON.parse(gunzipSync(fs.readFileSync(path.join(references,language+'.json.gz'))).toString('utf8'));
  if(!demandObject(reference)||typeof reference.sourceCommit!=='string'||reference.language!==language||!Array.isArray(reference.wires)||!reference.wires.every((v:unknown)=>typeof v==='string'))throw Error('Invalid baseline reference.');
  const started=performance.now();const layout=await planSearchPacksAsync(reference.wires as string[],reference.sourceCommit,language,pool);
  fs.mkdirSync(path.join(output,'generated/search',language),{recursive:true});
  for(const file of layout.files)fs.writeFileSync(path.join(output,file.descriptor.url),file.payload);
  fs.writeFileSync(path.join(output,'generated/search',language,'manifest.json'),layout.manifestText);
  const report={language,sourceCommit:reference.sourceCommit,version:layout.manifest.schemaVersion,rawBytes:layout.rawBytes,gzipBytes:layout.gzipBytes,files:layout.files.length,planMs:performance.now()-started};reports.push(report);console.log(JSON.stringify(report));
 }
 fs.writeFileSync(path.join(output,'comparison.json'),JSON.stringify(reports,null,2)+'\n');
}finally{await pool.close();}

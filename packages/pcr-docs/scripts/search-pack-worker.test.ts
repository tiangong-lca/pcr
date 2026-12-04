import test,{after} from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {tmpdir} from "node:os";
import {fileURLToPath} from "node:url";
import {spawnSync} from "node:child_process";
import {compileDocsBrowserAssets} from "./browser-assets.ts";
const output=fs.mkdtempSync(path.join(tmpdir(),"pcr-emitted-search-"));
compileDocsBrowserAssets({outputRoot:output});
fs.copyFileSync(fileURLToPath(import.meta.resolve("flexsearch")),path.join(output,"search-engine.mjs"));
after(()=>fs.rmSync(output,{recursive:true,force:true}));
for(const version of [5,6,7,8,9,10,11,12,13,14])for(const scenario of ["chinese","cutoff","channels","duplicates","late-retry","late-import-retry","lazy","identity","legacy-1","legacy-2","legacy-3","legacy-4","legacy-5","mixed-format"])test("emitted Worker v"+version+": "+scenario,()=>{
 const result=spawnSync(process.execPath,[fileURLToPath(new URL("./fixtures/search-pack-worker.ts",import.meta.url)),output,scenario,String(version)],{encoding:"utf8",timeout:30_000});
 assert.equal(result.status,0,result.stdout+result.stderr);assert.equal(result.signal,null);
});

for(const version of [10,14])for(const scenario of ["decoder-retry","brotli-overflow","brotli-truncated","brotli-trailing"])test("emitted Worker v"+version+": "+scenario,()=>{
 const result=spawnSync(process.execPath,[fileURLToPath(new URL("./fixtures/search-pack-worker.ts",import.meta.url)),output,scenario,String(version)],{encoding:"utf8",timeout:30_000});
 assert.equal(result.status,0,result.stdout+result.stderr);assert.equal(result.signal,null);
});

for(const version of [13,14])test("emitted Worker v"+version+": exact large subset ranks and unchanged query cutoff",()=>{
 const result=spawnSync(process.execPath,[fileURLToPath(new URL("./fixtures/search-pack-worker.ts",import.meta.url)),output,"large-subsets",String(version)],{encoding:"utf8",timeout:30_000});
 assert.equal(result.status,0,result.stdout+result.stderr);assert.equal(result.signal,null);
});

for(const language of ['en-US','zh-CN'])test('emitted binary Worker restores original ordered results and retries corrupt initialization: '+language,()=>{
 const result=spawnSync(process.execPath,[fileURLToPath(new URL('./fixtures/search-binary-worker.ts',import.meta.url)),output,language],{encoding:'utf8',timeout:30000});
 assert.equal(result.status,0,result.stdout+result.stderr);assert.equal(result.signal,null);
});

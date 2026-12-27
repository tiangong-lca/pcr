import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { EventEmitter } from "node:events";
import fs from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { createAuthoringPcr } from "../../../builder/lib/pcr-authoring-fixture.ts";
import { lifecycle, publish, syncStructured } from "../../../builder/lib/manifest-lifecycle.ts";
import { renderYaml } from "../../pcr-core/src/yaml-lite.ts";
import { parseGenerateWorkers, runGeneratePcrPool, generatePcrEntries, type GeneratePcrPoolContext } from "./generate-pcr-pool.ts";

import {listPcrs} from "../../pcr-core/src/index.ts";
import {renderMarkdown} from "./markdown.ts";
import type {PcrEntryResult} from "./generate-pcr-entry.ts";
import {createRawManifest,verifyRawManifestSources}from'./raw-manifest-export.ts';
import {parseRawManifest,RAW_MANIFEST_FILE,rawManifestBytes}from'../lib/raw-manifest.ts';
import {createRawBinding}from'./raw-manifest-export.ts';

const generateScript = fileURLToPath(new URL("./generate.ts", import.meta.url));
const sha = (bytes: string | Uint8Array) => "sha256:" + createHash("sha256").update(bytes).digest("hex");

function collectFiles(rootDir: string, base = ""): Map<string, Buffer> {
  const result = new Map<string, Buffer>();
  for (const entry of fs.readdirSync(path.join(rootDir, base), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const rel = base ? base + "/" + entry.name : entry.name;
    if (entry.isDirectory()) {
      for (const [k, v] of collectFiles(rootDir, rel)) result.set(k, v);
    } else if (entry.isFile()) {
      result.set(rel, fs.readFileSync(path.join(rootDir, rel)));
    }
  }
  return result;
}

function normalizeReport(bytes: Buffer): string {
  const parsed = JSON.parse(bytes.toString("utf8")) as { metrics?: { generationMs?: number } };
  if (parsed.metrics && typeof parsed.metrics.generationMs === "number") parsed.metrics.generationMs = 0;
  return JSON.stringify(parsed);
}

function buildMultiPcrFixture(): { temporary: string; root: string; pcrs: Array<{ id: string; path: string }> } {
  const temporary = fs.mkdtempSync(path.join(tmpdir(), "pcr-gen-pool-"));
  const root = path.join(temporary, "source");
  fs.mkdirSync(root, { recursive: true });
  const items = [
    { id: "pcr.agriculture.crops.wheat-a", libraryPath: "library/pcrs/agriculture/crops/wheat-a", en: "Synthetic wheat A", zh: "合成小麦 A", publishHistory: true },
    { id: "pcr.agriculture.crops.wheat-b", libraryPath: "library/pcrs/agriculture/crops/wheat-b", en: "Synthetic wheat B", zh: "合成小麦 B", publishHistory: false },
    { id: "pcr.energy.power.solar-c", libraryPath: "library/pcrs/energy/power/solar-c", en: "Synthetic solar C", zh: "合成光伏 C", publishHistory: false },
  ];
  const pcrs: Array<{ id: string; path: string }> = [];
  for (const item of items) {
    const fixture = createAuthoringPcr(root, {
      schemaVersion: 2,
      libraryPath: item.libraryPath,
      languages: ["en-US", "zh-CN"],
      titles: { "en-US": item.en, "zh-CN": item.zh },
    });
    for (const file of ["manifest.yaml", "pcr.en-US.md", "pcr.zh-CN.md"]) {
      const target = path.join(fixture.pcrDir, file);
      fs.writeFileSync(target, fs.readFileSync(target, "utf8").replaceAll("pcr.agriculture.crops.wheat-seed", item.id));
    }
    syncStructured({ root, pcr: fixture.libraryPath });
    if (item.publishHistory) {
      lifecycle({ root, pcr: fixture.libraryPath, status: "active", "content-maturity": "reviewed_methodology", translation: "zh-CN=reviewed" });
      publish({ root, pcr: fixture.libraryPath, version: "1.0.0" });
    }
    pcrs.push({ id: item.id, path: fixture.libraryPath });
  }
  const registryPath = "classifications/aliases/pcr-id-aliases.yaml";
  const registry = renderYaml({ schema_version: 1, registry_kind: "legacy-pcr-id-aliases", status: "current", aliases: [] });
  fs.mkdirSync(path.dirname(path.join(root, registryPath)), { recursive: true });
  fs.writeFileSync(path.join(root, registryPath), registry);
  fs.writeFileSync(
    path.join(root, "library/catalog.yaml"),
    renderYaml({
      schema_version: 1,
      catalog_status: "current",
      pcr_index: "library/indexes/pcr-index.yaml",
      classification_mappings: [],
      pcr_id_aliases: { path: registryPath, hash_mode: "exact_bytes", sha256: sha(registry), entry_count: 0 },
    }),
  );
  fs.mkdirSync(path.join(root, "library/indexes"), { recursive: true });
  fs.writeFileSync(
    path.join(root, "library/indexes/pcr-index.yaml"),
    renderYaml({
      schema_version: 1,
      index_kind: "tiangong-pcr-material-catalog",
      status: "current",
      summary: { total: pcrs.length },
      pcrs,
    }),
  );
  const guidePath = "packages/pcr-docs/public/getting-started.md";
  fs.mkdirSync(path.dirname(path.join(root, guidePath)), { recursive: true });
  fs.copyFileSync(new URL("../public/getting-started.md", import.meta.url), path.join(root, guidePath));
  fs.copyFileSync(new URL("../public/getting-started.zh-CN.md", import.meta.url), path.join(root, "packages/pcr-docs/public/getting-started.zh-CN.md"));
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, stdio: "pipe" });
  git("init", "-q", "-b", "main");
  git("add", "-A");
  git("-c", "user.name=PCR Test", "-c", "user.email=pcr-test@example.invalid", "commit", "-qm", "Multi-PCR pool fixture");
  return { temporary, root, pcrs };
}

test("parseGenerateWorkers accepts 1 through 4 and rejects invalid values", () => {
  assert.equal(parseGenerateWorkers(undefined), 1);
  assert.equal(parseGenerateWorkers("1"), 1);
  assert.equal(parseGenerateWorkers("2"), 2);
  assert.equal(parseGenerateWorkers("3"), 3);
  assert.equal(parseGenerateWorkers("4"), 4);
  for (const invalid of ["", "0", "5", "two"]) {
    assert.throws(() => parseGenerateWorkers(invalid), /PCR_DOCS_GENERATE_WORKERS/u);
  }
});

test("hosted and isolated generation preserve the serial export", () => {
  const { temporary, root } = buildMultiPcrFixture();
  try {
    const out1 = path.join(temporary, "out-1");
    const out2 = path.join(temporary, "out-2");
    const out4 = path.join(temporary, "out-4");
    const out24 = path.join(temporary, "out-isolated");
    const run = (output: string, workers: string) =>
      spawnSync(process.execPath, [generateScript, "--source-root", root, "--output-root", output], {
        encoding: "utf8",
        env: { ...process.env, PCR_DOCS_GENERATE_WORKERS: workers, ...(workers === "24" ? {
          PCR_WEB_PROFILE: "isolated-main", GITHUB_REPOSITORY: "tiangong-lca/pcr",
          GITHUB_WORKFLOW_REF: "tiangong-lca/pcr/.github/workflows/validate.yml@refs/heads/main",
          GITHUB_EVENT_NAME: "push", GITHUB_REF: "refs/heads/main",
        } : {}) },
        maxBuffer: 8 * 1024 * 1024,
      });
    const r1 = run(out1, "1");
    assert.equal(r1.status, 0, r1.stderr);
    const r2 = run(out2, "2");
    assert.equal(r2.status, 0, r2.stderr);
    assert.match(r2.stdout, /"event":"pcr-document-generation"/u);
    const r4 = run(out4, "4");
    assert.equal(r4.status, 0, r4.stderr);
    assert.match(r4.stdout, /"event":"pcr-document-generation"/u);

    const isolated = run(out24, "24");
    assert.equal(isolated.status, 0, isolated.stderr);
    const files1 = collectFiles(out1);
    for (const outDir of [out2, out4, out24]) {
      const filesN = collectFiles(outDir);
      assert.deepEqual([...files1.keys()], [...filesN.keys()]);
      for (const [rel, bytes1] of files1) {
        const bytesN = filesN.get(rel)!;
        if (rel === ".generated/report.json") {
          assert.equal(normalizeReport(bytes1), normalizeReport(bytesN), rel);
        } else {
          assert.ok(bytes1.equals(bytesN), "Output differed for " + rel);
        }
      }
    }
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
});

test("generate pool rejects invalid pool size, worker faults, and propagates task failures deterministically", async () => {
  const baseContext: GeneratePcrPoolContext = {
    root: "/tmp",
    stage: "/tmp",
    origin: "https://pcr.tiangong.earth",
    sourceDate: "2026-01-01T00:00:00Z",
    modified: new Map(),
    tracked: new Map(),
    pcrs: [
      { id: "pcr.a", path: "library/pcrs/a/b/c", readiness: { status: "ready", missing: [] } as never },
      { id: "pcr.b", path: "library/pcrs/a/b/d", readiness: { status: "ready", missing: [] } as never },
    ],
    onEntry() {},
  };
  await assert.rejects(runGeneratePcrPool(baseContext, { workers: 5 as never }), /Invalid PCR generation pool size/u);
  await runGeneratePcrPool({ ...baseContext, pcrs: [] }, { workers: 2 });

  // Fake child that reports failure for pcr.a
  let pidCounter = 1000;
  const makeFakeChild = (behavior: "fail-first" | "bad-ready" | "early-close") =>
    (() => {
      const emitter = new EventEmitter() as EventEmitter & {
        pid: number;
        connected: boolean;
        send: (msg: Record<string, unknown>, cb?: (err: Error | null) => void) => boolean;
        kill: () => boolean;
      };
      emitter.pid = ++pidCounter;
      emitter.connected = true;
      emitter.kill = () => {
        emitter.connected = false;
        setImmediate(() => emitter.emit("close", 0));
        return true;
      };
      emitter.send = (msg, cb) => {
        cb?.(null);
        if (msg.type === "initialize") {
          setImmediate(() => {
            if (behavior === "bad-ready") emitter.emit("message", { type: "ready", pid: -1, heapLimitBytes: 1024 });
            else if (behavior === "early-close") emitter.emit("close", 1);
            else emitter.emit("message", { type: "ready", pid: emitter.pid, heapLimitBytes: 1024 * 1024 });
          });
        } else if (msg.type === "batch" && behavior === "fail-first") {
          const first = (msg.items as Array<{ index: number; pcr: { id: string } }>)[0]!;
          setImmediate(() =>
            emitter.emit("message", {
              type: "failure",
              index: first.index,
              pcrId: first.pcr.id,
              error: { name: "Error", message: "boom:" + first.pcr.id },
            }),
          );
        } else if (msg.type === "stop") {
          setImmediate(() => emitter.emit("close", 0));
        }
        return true;
      };
      return emitter;
    }) as never;

  await assert.rejects(runGeneratePcrPool(baseContext, { workers: 2, createChild: makeFakeChild("fail-first") }), /boom:pcr\.a/u);
  await assert.rejects(runGeneratePcrPool(baseContext, { workers: 1, createChild: makeFakeChild("bad-ready") }), /Invalid PCR generation child identity/u);
  await assert.rejects(runGeneratePcrPool(baseContext, { workers: 1, createChild: makeFakeChild("early-close") }), /closed before completion/u);
});

test('large out-of-order batches preserve every input position and reject the earliest source failure', async () => {
  for (const fail of [false, true]) {
    const observed: number[] = [];
    const children: Array<EventEmitter & {pid:number;connected:boolean;send:(message:Record<string,unknown>, callback?:(error:Error|null)=>void)=>boolean;kill:()=>boolean}> = [];
    const pcrs = Array.from({length:500}, (_,index) => ({id:`pcr.${index}`,path:`library/pcrs/test/batch/item-${index}`,readiness:{} as never}));
    const context: GeneratePcrPoolContext = {root:'/unused',stage:'/unused',origin:'https://pcr.tiangong.earth',sourceDate:'2026-12-12',
      modified:new Map(),tracked:new Map(),pcrs,onEntry(index){observed.push(index);}};
    const createChild = (() => {
      const child = new EventEmitter() as typeof children[number];child.pid=9000+children.length;child.connected=true;children.push(child);
      child.kill=()=>{child.connected=false;setImmediate(()=>child.emit('close',0));return true;};
      child.send=(message,callback)=>{
        callback?.(null);
        if(message.type==='initialize')setImmediate(()=>child.emit('message',{type:'ready',pid:child.pid,heapLimitBytes:1024*1024}));
        if(message.type==='stop')child.kill();
        if(message.type==='batch'){
          const items=message.items as Array<{index:number;pcr:{id:string}}>;
          // The later 280 failure arrives before 140; neither may overtake the
          // canonical first failure or publish entries beyond its position.
          setTimeout(()=>{
            if(!child.connected)return;
            for(const item of [...items].reverse())child.emit('message',fail&&(item.index===140||item.index===280)
              ?{type:'failure',index:item.index,pcrId:item.pcr.id,error:{name:'Error',message:`source-${item.index}`}}
              :{type:'result',index:item.index,pcrId:item.pcr.id,result:{}});
          },items.some(item=>item.index===140)?30:0);
        }
        return true;
      };
      return child;
    }) as never;
    if(fail){await assert.rejects(runGeneratePcrPool(context,{workers:2,createChild}),/source-140/u);assert.deepEqual(observed,Array.from({length:140},(_,index)=>index));}
    else{await runGeneratePcrPool(context,{workers:2,createChild});assert.deepEqual(observed,Array.from({length:500},(_,index)=>index));}
    assert.ok(children.every(child=>!child.connected));
  }
});

test("verified route inventory coalesces serial and worker reading pages without changing logical searches or downloads", async () => {
  const {temporary, root: sourceRoot, pcrs: fixturePcrs} = buildMultiPcrFixture();
  const root = fs.realpathSync(sourceRoot);
  try {
    const target = fixturePcrs[1]!;
    for (const language of ["en-US", "zh-CN"]) {
      const file = path.join(root, target.path, "pcr." + language + ".md");
      fs.appendFileSync(file, Array.from({length: 4}, (_, i) => "\n\n## Extra " + i + "\n\n" + "x".repeat(120000)).join(""));
    }
    syncStructured({root, pcr: target.path});
    const git = (...args: string[]) => execFileSync("git", args, {cwd: root, encoding: "utf8"});
    git("add", "-A"); git("-c", "user.name=PCR Test", "-c", "user.email=pcr-test@example.invalid", "commit", "-qm", "Bounded reading groups");
    const tracked = new Map(git("ls-tree", "-r", "HEAD").trim().split("\n").map(line => {
      const [meta, name] = line.split("\t"); return [name!, meta!.split(" ")[2]!] as const;
    }));
    const pcrs = listPcrs({root, scope: "material"});
    const base = {root, origin: "https://pcr.tiangong.earth", sourceDate: "2026-11-29T00:00:00Z", modified: new Map<string,string>(), tracked, pcrs};
    const collect = async (name: string, workers: 1|2, readingAliases?: readonly {from:string;to:string;anchor:string}[]) => {
      const entries: PcrEntryResult[] = [], stage = path.join(temporary, name); fs.mkdirSync(stage);
      await generatePcrEntries({...base, stage, ...(readingAliases === undefined ? {} : {readingAliases}), onEntry(index, entry) {entries[index] = entry;}}, workers);
      return {entries, stage};
    };
    const before = await collect("before", 1);
    const aliases: Array<{from:string;to:string;anchor:string}> = [];
    const targetEntry = before.entries.find(entry => entry.record.id === target.id)!;
    for (const language of ["en-US", "zh-CN"]) {
      const sourcePath = target.path + "/pcr." + language + ".md";
      const result = renderMarkdown(fs.readFileSync(path.join(root, sourcePath), "utf8"), sourcePath, {packAdjacent: true});
      const rootUrl = targetEntry.record.urls[language]!;
      const urls = result.parts.map((part, i) => i ? rootUrl + "chapters/" + encodeURIComponent(part.slug) + "/" : rootUrl);
      const owners = new Map(result.parts.flatMap((part, i) => part.anchors.map(anchor => [anchor, urls[i]!] as const)));
      for (const [index, part] of result.logicalParts.entries()) {
        const from = index ? rootUrl + "chapters/" + encodeURIComponent(part.slug) + "/" : rootUrl;
        if (!urls.includes(from)) aliases.push({from, to: owners.get(part.anchors[0]!)!, anchor: part.anchors[0]!});
      }
    }
    assert.ok(aliases.length >= 2);
    const serial = await collect("serial", 1, aliases), parallel = await collect("parallel", 2, aliases);
    assert.deepEqual(parallel.entries, serial.entries);
    const search = (entries: PcrEntryResult[]) => entries.flatMap(entry => entry.searches.map(({page,text}) => ({
      key: page.key, url: page.url, title: page.title, description: page.description, language: page.language,
      domain: page.domain, subdomain: page.subdomain, pcrId: page.pcrId, indexable: page.indexable, text})));
    assert.deepEqual(search(serial.entries), search(before.entries));
    assert.ok(serial.entries.reduce((n, entry) => n + entry.pages.length, 0) < before.entries.reduce((n, entry) => n + entry.pages.length, 0));
    const oldFiles = collectFiles(before.stage), newFiles = collectFiles(serial.stage);
    for (const [file, body] of oldFiles) if (file.startsWith("public/raw/") || file.startsWith("data/")) assert.ok(body.equals(newFiles.get(file)!));
    await assert.rejects(collect("missing", 1, aliases.slice(1)), /missing retained logical route/u);
  } finally {fs.rmSync(temporary, {recursive: true, force: true});}
});

test('Blob production mode preserves serial/worker current and historical originals without static raw files',async()=>{
 const {temporary,root:inputRoot}=buildMultiPcrFixture(),root=fs.realpathSync(inputRoot);
 try{
  const git=(...args:string[])=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
  const tracked=new Map(git('ls-tree','-r','HEAD').split('\n').map(line=>{const[meta,file]=line.split('\t');return[file!,meta!.split(' ')[2]!]as const;}));
  const base={root,origin:'https://pcr.tiangong.earth',sourceDate:'2026-11-29T00:00:00Z',modified:new Map<string,string>(),tracked,pcrs:listPcrs({root,scope:'material'})};
  const collect=async(name:string,workers:1|2,rawBlob:boolean)=>{
   const stage=path.join(temporary,name);fs.mkdirSync(stage);const entries:PcrEntryResult[]=[];
   await generatePcrEntries({...base,stage,rawBlob,onEntry(index,entry){entries[index]=entry;}},workers);return{stage,entries};
  };
  const legacy=await collect('physical',1,false),serial=await collect('blob-serial',1,true),parallel=await collect('blob-workers',2,true);
  assert.deepEqual(serial.entries,legacy.entries);assert.deepEqual(parallel.entries,serial.entries);
  const files=collectFiles(legacy.stage);
  for(const output of [serial,parallel]){
   const actual=collectFiles(output.stage);assert(![...actual.keys()].some(file=>file.startsWith('public/raw/')));
   for(const[file,body]of actual)assert(body.equals(files.get(file)!),'A non-raw artifact changed: '+file);
  }
  const downloads=[...new Map(serial.entries.flatMap(entry=>entry.downloads).map(download=>[download.url,download])).values()];
  const identity={schema:1 as const,version:'0.4.15',tag:'v0.4.15',sourceCommit:git('rev-parse','HEAD'),sourceFingerprint:'sha256:'+'a'.repeat(64)};
  const manifest=createRawManifest(root,identity,downloads);assert.equal(manifest.files.length,downloads.length);
  assert.equal(verifyRawManifestSources(root,manifest,identity,downloads).length,downloads.length);
  assert(downloads.some(download=>download.sourcePath.includes('/releases/')),'Historical originals are part of the same complete inventory');
 }finally{fs.rmSync(temporary,{recursive:true,force:true});}
});

test('real versioned generator publishes one canonical manifest and matching staged binding with no raw files',()=>{
 const {temporary,root:sourceRoot}=buildMultiPcrFixture(),root=fs.realpathSync(sourceRoot),output=path.join(temporary,'cas-output');
 try{
  const config={schema:1,version:'0.4.15',node:'24.19.0',npm:'12.2.0',web:{site:'global',origin:'https://pcr.tiangong.earth'}};
  fs.writeFileSync(path.join(root,'product-release.json'),JSON.stringify(config));
  for(const[relative,name]of [['packages/tiangong-pcr-cli/package.json','@tiangong-lca/pcr'],['packages/tiangong-pcr-library/package.json','@tiangong-lca/pcr-library'],['packages/pcr-docs/package.json','@tiangong-lca/pcr-docs']]as const){
   fs.mkdirSync(path.dirname(path.join(root,relative)),{recursive:true});fs.writeFileSync(path.join(root,relative),JSON.stringify({name,private:true,version:'0.4.15'}));
  }
  const git=(...args:string[])=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();git('add','-A');git('-c','user.name=Fixture','-c','user.email=fixture@example.invalid','commit','-qm','CAS release fixture');
  const run=spawnSync(process.execPath,[generateScript,'--source-root',root,'--output-root',output],{encoding:'utf8',maxBuffer:8*1024*1024,env:{...process.env,PCR_DOCS_GENERATE_WORKERS:'2'}});
  assert.equal(run.status,0,run.stderr);
  const file=path.join(output,'public',RAW_MANIFEST_FILE),bytes=fs.readFileSync(file),manifest=parseRawManifest(bytes);
  assert.equal(manifest.identity.sourceCommit,git('rev-parse','HEAD'));assert.equal(manifest.identity.version,'0.4.15');
  assert.equal(fs.existsSync(path.join(output,'public/generated/raw')),false);
  const binding=fs.readFileSync(path.join(output,'.generated/raw-binding.json'),'utf8');assert.equal(binding,JSON.stringify(createRawBinding(manifest,bytes))+'\n');
  assert(fs.existsSync(path.join(output,'.generated/raw-http.json')));assert(Buffer.from(rawManifestBytes(manifest)).equals(bytes));
  const report=JSON.parse(fs.readFileSync(path.join(output,'.generated/report.json'),'utf8'))as{downloads:PcrEntryResult['downloads']};
  assert.equal(verifyRawManifestSources(root,manifest,manifest.identity,report.downloads).length,report.downloads.length);
 }finally{fs.rmSync(temporary,{recursive:true,force:true});}
});

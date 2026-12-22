import {createRawDownloadHandler} from '../../packages/pcr-docs/lib/raw-blob-route.ts';
import {RAW_MANIFEST_FILE,readRawManifestBytes,rawManifestEntries,type RawManifest} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import {createQualificationBlobStore,type QualificationBlobStore} from '../../builder/scripts/product-raw.ts';
import {assertProductIdentity} from '../../builder/scripts/product-identity.ts';
import {NAVIGATION_INLINE_FILE} from '../../packages/pcr-docs/lib/navigation-trees.ts';
import {createProviderMiddleware,createInlineProviderMiddleware} from '../../middleware.ts';
import {NAVIGATION_BINDING_FILE,PREFETCH_NAME,prefetchRequestPath} from '../../packages/pcr-docs/lib/navigation-trees.ts';
import {navigationWebProof,verifyNavigationTrees,type NavigationProbe} from '../../packages/pcr-docs/scripts/navigation-tree-export.ts';
import {verifyProviderRuntimeExport,verifyProviderRuntimeSource,providerRuntimeSourceRoot,type ProviderRuntime} from '../../packages/pcr-docs/scripts/provider-runtime.ts';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {constants, closeSync, existsSync, fstatSync, lstatSync, mkdirSync, openSync, readFileSync, readdirSync, realpathSync, writeFileSync} from 'node:fs';
import {createServer} from 'node:http';
import type {Server} from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {chromium, firefox, webkit} from 'playwright';
import type {Page, Browser, BrowserType, Request, Response} from 'playwright';
import { gettingStartedGuide } from '../../packages/pcr-docs/lib/getting-started.ts';
import { decodeRecordData } from '../../packages/pcr-docs/lib/record-data.ts';
import { decodeInspectorSources } from '../../packages/pcr-docs/lib/source-inspector-data.ts';
import { INLINE_DOWNLOAD_NAMES, INLINE_MANIFEST_LIMIT, decodeInlineDownloadUrl } from '../../packages/pcr-docs/scripts/raw-download.ts';
import { STATIC_ROUTE_ALIASES_FILE, verifyStaticRouteAliases } from '../../packages/pcr-docs/scripts/static-route-aliases.ts';
import { LANGUAGE_PREFERENCE_KEY, preferredRoute } from '../../packages/pcr-docs/lib/language-preference.ts';

export class SiteBrowserError extends Error {
  readonly code:string;
  constructor(code:string,message:string,options?:ErrorOptions){super(message,options);this.name='SiteBrowserError';this.code=code;}
}
const QUALIFIED_PLAYWRIGHT_VERSION = '1.66.0';
export const SITE_BROWSER_ENGINES = ['chromium','firefox','webkit'] as const;
export interface SiteBrowserOptions {root:string;report:string;engines?:readonly SiteBrowserEngine[];rawBlobStore?:QualificationBlobStore;sourceRoot?:string;targetPcrPaths?:readonly string[]}
export interface ExportFile {path:string;bytes:number;sha256:string}
export interface SiteRoute {kind:'home'|'catalog'|'pcr'|'module'|'history'|'guide';locale:'en'|'zh'|'default';path:string}
export interface SiteExport {root:string;files:ExportFile[];treeSha256:string;bytes:number;source:Record<string,unknown>;routes:SiteRoute[];rawManifest?:RawManifest;availability:{locale:string;kind:string;present:boolean}[];staticRouteAliases?:ReturnType<typeof verifyStaticRouteAliases>|undefined}
function object(value:unknown):value is Record<string,unknown>{return typeof value==='object'&&value!==null&&!Array.isArray(value);}
function failure(code:string,message:string):never {throw new SiteBrowserError(code,message);}
function contained(root:string,file:string){const rel=path.relative(root,file);return rel!==''&&!rel.startsWith('..'+path.sep)&&rel!=='..'&&!path.isAbsolute(rel);}
function readRegular(root:string,relative:string):Buffer {
 const file=path.resolve(root,relative);if(!contained(root,file))failure('SITE_EXPORT_PATH','Export path escapes its root.');
 let current=root;for(const part of path.relative(root,file).split(path.sep)){current=path.join(current,part);const stat=lstatSync(current);if(stat.isSymbolicLink())failure('SITE_EXPORT_PATH','Export inputs must not contain symbolic links.');}
 const fd=openSync(file,constants.O_RDONLY|constants.O_NOFOLLOW|constants.O_NONBLOCK);
 try {if(!fstatSync(fd).isFile())failure('SITE_EXPORT_PATH','Export input must be a regular file.');return readFileSync(fd);}finally{closeSync(fd);}
}
function readIdentityJson(root:string,key:string):unknown {try{const value:unknown=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readRegular(root,key)));const finite=(item:unknown):boolean=>typeof item==='number'?Number.isFinite(item):Array.isArray(item)?item.every(finite):object(item)?Object.values(item).every(finite):true;if(!finite(value))failure('SITE_EXPORT_IDENTITY','Identity contains a nonfinite number.');return value;}catch(error){if(error instanceof SiteBrowserError)throw error;throw new SiteBrowserError('SITE_EXPORT_IDENTITY','Invalid UTF-8/JSON identity: '+key,{cause:error});}}
function hash(bytes:Buffer|string){return createHash('sha256').update(bytes).digest('hex');}
export function parseSiteBrowserEngine(value:string):SiteBrowserEngine {
 if(SITE_BROWSER_ENGINES.includes(value as SiteBrowserEngine))return value as SiteBrowserEngine;
 failure('SITE_BROWSER_ARGUMENT','Expected --engine to be one of: '+SITE_BROWSER_ENGINES.join(', ')+'.');
}
export function parseSiteBrowserArguments(args:readonly string[]):SiteBrowserOptions|'help' {
 if(args.length===1&&args[0]==='--help')return 'help';
 const values:Record<string,string>={};
 for(let i=0;i<args.length;i+=2){const key=args[i],value=args[i+1];if((key!=='--root'&&key!=='--report'&&key!=='--engine'&&key!=='--source-root'&&key!=='--pcr-paths')||!value||value.startsWith('--')||values[key]!==undefined)failure('SITE_BROWSER_ARGUMENT','Expected --root <existing export>, --report <new evidence directory>, and optional --engine <chromium|firefox|webkit> and --source-root <same-source checkout>.');values[key]=value;}
 if(!values['--root']||!values['--report'])failure('SITE_BROWSER_ARGUMENT','Both --root and --report are required.');
 const engines=values['--engine']?[parseSiteBrowserEngine(values['--engine'])]:undefined;
 return {root:path.resolve(values['--root']),report:path.resolve(values['--report']),...(engines?{engines}:{}),...(values['--pcr-paths']?{targetPcrPaths:values['--pcr-paths'].split(',')}:{}),...(values['--source-root']?{sourceRoot:path.resolve(values['--source-root'])}:{})};
}
/** Explicit additional leaves; reject missing locales instead of silently substituting another PCR. */
export function targetedPcrRoutes(paths:readonly string[],files:readonly ExportFile[]):SiteRoute[] {
 if(!paths.length||paths.length>20||new Set(paths).size!==paths.length)failure('SITE_BROWSER_ARGUMENT','Expected 1–20 unique semantic PCR paths.');
 return paths.flatMap(pcr=>{
  if(!/^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/u.test(pcr))failure('SITE_BROWSER_ARGUMENT','Invalid semantic PCR path.');
  return (['en','zh'] as const).map(locale=>{
   const route=`/${locale}/docs/pcr/${pcr}/`;
   if(!files.some(file=>file.path===route.slice(1)+'index.html'))failure('SITE_EXPORT_INPUT','Requested PCR page absent: '+route);
   return {kind:'pcr' as const,locale,path:route};
  });
 });
}
export function inspectSiteExport(input:string):SiteExport {
 const root=path.resolve(input);if(!existsSync(root)||lstatSync(root).isSymbolicLink()||!lstatSync(root).isDirectory())failure('SITE_EXPORT_INPUT','Root must be an existing export directory.');
 const canonical=realpathSync(root),files:ExportFile[]=[];
 function visit(relative:string){for(const entry of readdirSync(path.join(canonical,relative),{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name,'en'))){const key=relative?relative+'/'+entry.name:entry.name;if(entry.isSymbolicLink())failure('SITE_EXPORT_PATH','Export inputs must not contain symbolic links.');if(entry.isDirectory())visit(key);else if(entry.isFile()){const bytes=readRegular(canonical,key);files.push({path:key,bytes:bytes.length,sha256:hash(bytes)});}else failure('SITE_EXPORT_PATH','Export inputs must be regular files or directories.');}}
 visit('');
 const fileSet=new Set(files.map(file=>file.path));if(files.some(file=>/\.(?:ts|tsx|mts|cts)$/u.test(file.path)))failure('SITE_EXPORT_INPUT','Browser exports must not contain raw TypeScript source.');
 for(const key of ['index.html','en/index.html','zh/index.html','en/docs/pcr/index.html','zh/docs/pcr/index.html','generated/version.json','generated/product-release.json','generated/search-worker.mjs','en/docs/getting-started/index.html','zh/docs/getting-started/index.html'])if(!fileSet.has(key))failure('SITE_EXPORT_INPUT','Missing required exported input: '+key);
 const source=readIdentityJson(canonical,'generated/version.json');
 if(!object(source)||typeof source.sourceCommit!=='string'||! /^[a-f0-9]{40,64}$/u.test(source.sourceCommit)||typeof source.sourceFingerprint!=='string'||!/^sha256:[a-f0-9]{64}$/u.test(source.sourceFingerprint))failure('SITE_EXPORT_IDENTITY','Version metadata must bind sourceCommit and sourceFingerprint.');
 const release=readIdentityJson(canonical,'generated/product-release.json');
 if(!object(release)||release.sourceCommit!==source.sourceCommit||release.sourceFingerprint!==source.sourceFingerprint)failure('SITE_EXPORT_IDENTITY','Version and product identity disagree.');
 const rawManifest=fileSet.has(RAW_MANIFEST_FILE)?readRawManifestBytes(readRegular(canonical,RAW_MANIFEST_FILE),assertProductIdentity(release)):undefined;
 if(rawManifest&&files.some(file=>file.path.startsWith('generated/raw/')))failure('SITE_EXPORT_INPUT','Blob CAS export must contain zero static raw originals.');
 const routes:SiteRoute[]=[{kind:'home',locale:'default',path:'/'}],availability:SiteExport['availability']=[];
 for(const locale of ['en','zh'] as const){routes.push({kind:'guide',locale,path:gettingStartedGuide(locale).url},{kind:'home',locale,path:`/${locale}/`},{kind:'catalog',locale,path:`/${locale}/docs/pcr/`});
  const candidates=files.filter(file=>file.path.startsWith(`${locale}/docs/pcr/`)&&file.path.endsWith('/index.html')&&file.path.split('/').length===7).sort((a,b)=>b.bytes-a.bytes||a.path.localeCompare(b.path,'en'));
  if(!candidates[0])failure('SITE_EXPORT_INPUT','No exported PCR leaf for '+locale);routes.push({kind:'pcr',locale,path:'/'+candidates[0].path.slice(0,-10)});
  for(const kind of ['module','history'] as const){const candidate=files.filter(file=>file.path.startsWith(`${locale}/docs/`)&&file.path.endsWith('/index.html')&&(kind==='module'?file.path.includes('/modules/'):file.path.includes('/versions/'))).sort((a,b)=>b.bytes-a.bytes||a.path.localeCompare(b.path,'en'))[0];availability.push({locale,kind,present:!!candidate});if(candidate)routes.push({kind,locale,path:'/'+candidate.path.slice(0,-10)});}
 }
 if(!availability.some(item=>item.kind==='module'&&item.present))failure('SITE_EXPORT_INPUT','No exported module page.');
 const staticRouteAliases=verifySiteExportAliases(canonical);
 return {staticRouteAliases,root:canonical,files,...(rawManifest?{rawManifest}:{}),treeSha256:hash(files.map(file=>`${file.path}\0${file.bytes}\0${file.sha256}\n`).join('')),bytes:files.reduce((sum,file)=>sum+file.bytes,0),source,routes,availability};
}
export function prepareSiteBrowserReport(report:string,root:string):string {
 const output=path.resolve(report),canonicalRoot=realpathSync(root);
 let parent=path.dirname(output),suffix=path.basename(output);while(!existsSync(parent)){suffix=path.basename(parent)+path.sep+suffix;parent=path.dirname(parent);}
 const resolved=path.join(realpathSync(parent),suffix);
 if(resolved===canonicalRoot||contained(canonicalRoot,resolved)||contained(resolved,canonicalRoot))failure('SITE_BROWSER_REPORT','Report must be outside the export tree.');
 if(existsSync(output))failure('SITE_BROWSER_REPORT','Report directory must be new; existing evidence is never overwritten.');
 mkdirSync(output,{recursive:true});return realpathSync(output);
}
const mime:Record<string,string>={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.ico':'image/x-icon','.xml':'application/xml'};
/** New exports declare aliases explicitly; archived pre-capacity products retain physical RSC files. */
export function verifySiteExportAliases(root:string):ReturnType<typeof verifyStaticRouteAliases>|undefined {
 const source=readIdentityJson(root,'generated/version.json'),release=readIdentityJson(root,'generated/product-release.json');
 if(!object(source)||typeof source.sourceCommit!=='string')failure('SITE_EXPORT_IDENTITY','Aliases require a source identity.');
 if(existsSync(path.join(root,STATIC_ROUTE_ALIASES_FILE)))return verifyStaticRouteAliases(root,source.sourceCommit);
 if(object(release)&&typeof release.version==='string'&&/^(?:0\.[0-3]\.\d+|0\.4\.[0-8])$/u.test(release.version))return undefined;
 return failure('SITE_EXPORT_ALIASES','New exports require the source-bound static route alias manifest.');
}
export async function withSiteExportServer<T>(root:string,callback:(origin:string)=>Promise<T>,rawBlobStore?:QualificationBlobStore):Promise<T> {
 const canonical=realpathSync(root),aliases=new Map(verifySiteExportAliases(canonical)?.pairs.map(pair=>[pair.source,pair])??[]);
 const providerIdentity=readIdentityJson(canonical,'generated/version.json');assert.ok(object(providerIdentity)&&typeof providerIdentity.sourceCommit==='string');
 const providerRuntime=verifyProviderRuntimeExport(canonical,providerIdentity.sourceCommit);
 if(providerRuntime)verifyProviderRuntimeSource(providerRuntimeSourceRoot(import.meta.url),providerRuntime,providerIdentity.sourceCommit);
 const rawManifest=existsSync(path.join(canonical,RAW_MANIFEST_FILE))?readRawManifestBytes(readRegular(canonical,RAW_MANIFEST_FILE),assertProductIdentity(readIdentityJson(canonical,'generated/product-release.json'))):undefined;
 const rawRows=new Map(rawManifest?rawManifestEntries(rawManifest).map(entry=>[entry.path,entry]):[]);
 if(rawManifest&&(!rawBlobStore||rawBlobStore.manifestSha256!=='sha256:'+hash(readRegular(canonical,RAW_MANIFEST_FILE))||rawBlobStore.files!==rawRows.size))failure('SITE_EXPORT_INPUT','Blob CAS qualification requires an explicit authenticated external store.');
 const rawHandler=rawManifest&&rawBlobStore?createRawDownloadHandler({schemaVersion:1,sourceCommit:rawManifest.identity.sourceCommit,version:rawManifest.identity.version,sha256:rawBlobStore.manifestSha256,bytes:readRegular(canonical,RAW_MANIFEST_FILE).length},rawBlobStore,rawBlobStore.lastModified):undefined;
 const providerMiddleware=providerRuntime?.schemaVersion===4
  ?await createInlineProviderMiddleware(providerRuntime,readIdentityJson(canonical,NAVIGATION_INLINE_FILE))
  :createProviderMiddleware(providerRuntime!==undefined&&Object.hasOwn(providerRuntime,'navigationBinding')?readIdentityJson(canonical,NAVIGATION_BINDING_FILE):undefined);
 const server=createServer(async(request,response)=>{try{
  const raw=(request.url??'/').split('?')[0]!;const decoded=decodeURIComponent(raw);
  if(!decoded.startsWith('/')||decoded.includes('\\')||decoded.includes('\0')||decoded.split('/').some(segment=>segment==='.'||segment==='..')||/%(?:2f|5c)/iu.test(raw)){response.writeHead(403);response.end('Forbidden');return;}
  if(rawHandler&&decoded.startsWith('/generated/raw/')){
   const address=server.address();assert.ok(address&&typeof address==='object');const headers=new Headers();for(const [name,value]of Object.entries(request.headers))if(value!==undefined)headers.set(name,Array.isArray(value)?value.join(','):value);
   const handled=await rawHandler(new Request(new URL(request.url??'/',`http://127.0.0.1:${address.port}`),{method:request.method??'GET',headers}));
   response.writeHead(handled.status,Object.fromEntries(handled.headers));response.end(request.method==='HEAD'?undefined:Buffer.from(await handled.arrayBuffer()));return;
  }
  let providerPath:string|undefined,passed=false;
  if(providerRuntime){const address=server.address();assert.ok(address&&typeof address==='object');const headers=new Headers();for(const [name,value] of Object.entries(request.headers))if(value!==undefined)headers.set(name,Array.isArray(value)?value.join(','):value);
   const handled=await providerMiddleware({request:new Request(new URL(request.url??'/',`http://127.0.0.1:${address.port}`),{method:request.method??'GET',headers}),rewrite(target){providerPath=new URL(target).pathname;return new Response();},next(){passed=true;return new Response();}});
   if(!passed&&providerPath===undefined){response.writeHead(handled.status,Object.fromEntries(handled.headers));response.end(request.method==='HEAD'?undefined:Buffer.from(await handled.arrayBuffer()));return;}
  }
  const alias=aliases.get(raw);
  let relative=(providerPath?decodeURIComponent(providerPath):alias?decodeURIComponent(alias.target):decoded).slice(1);if(relative===''||(providerPath??decoded).endsWith('/'))relative+='index.html';else if(existsSync(path.join(canonical,relative))&&lstatSync(path.join(canonical,relative)).isDirectory())relative+='/index.html';
  const bytes=readRegular(canonical,relative);if(alias&&(bytes.length!==alias.bytes||hash(bytes)!==alias.sha256))failure('SITE_EXPORT_ALIASES','Alias target changed.');response.writeHead(200,{'content-type':mime[path.extname(relative)]??'application/octet-stream','cache-control':'no-store','content-length':bytes.length});response.end(request.method==='HEAD'?undefined:bytes);
 }catch(error){response.writeHead(error instanceof SiteBrowserError?403:404);response.end('Not found');}});
 await new Promise<void>((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 try {const address=server.address();assert.ok(address&&typeof address==='object');return await callback(`http://127.0.0.1:${address.port}`);}finally{await closeServer(server);}
}
async function closeServer(server:Server){server.closeAllConnections();await new Promise<void>((resolve,reject)=>server.close(error=>error?reject(error):resolve()));}
export interface InlineDownload {route:string;url:string;name:string;bytes:number;sha256:string}
export interface NativeDownload extends InlineDownload {transport:'inline'|'physical'}
/** One bounded HTML scan keeps independent legacy-inline and representation-neutral maxima. */
function scanDownloads(exported:SiteExport,includePhysical:boolean):{inline:InlineDownload[];native:NativeDownload[]} {
 const rawEntries=new Map(exported.rawManifest?rawManifestEntries(exported.rawManifest).map(entry=>[entry.path,entry]):[]);
 const inline=new Map<string,InlineDownload>(),native=new Map<string,NativeDownload>(),files=new Map(exported.files.map(file=>[file.path,file])),checked=new Map<string,ExportFile>();
 for(const file of exported.files.filter(item=>item.path.startsWith('en/docs/pcr/')&&item.path.endsWith('/index.html'))){
  for(const [tag] of readRegular(exported.root,file.path).toString('utf8').matchAll(/<a\b[^>]*>/gu)){
   const attributes=Object.fromEntries(Array.from(tag.matchAll(/\b(href|class|download)=(["'])(.*?)\2/gu),match=>[match[1],match[3]]));
   if(!attributes.class?.split(/\s+/u).includes('pcr-download-name'))continue;
   const url=attributes.href,name=attributes.download,route='/'+file.path.slice(0,-'index.html'.length);
   let candidate:NativeDownload;
   if(url?.startsWith('data:')){
    assert.ok(INLINE_DOWNLOAD_NAMES.some(value=>value===name),'Inline download requires manifest.yaml or a required-language filename');
    const bytes=decodeInlineDownloadUrl(url);assert.ok(bytes);if(name==='manifest.yaml')assert.ok(bytes.length<=INLINE_MANIFEST_LIMIT,'Inline manifest exceeds its bound');
    candidate={route,url,name:name!,bytes:bytes.length,sha256:hash(bytes),transport:'inline'};
    if(bytes.length>(inline.get(name!)?.bytes??-1))inline.set(name!,candidate);
   }else{
    if(!includePhysical||!INLINE_DOWNLOAD_NAMES.some(value=>value===name))continue;
    assert.ok(url,'Native download requires an href');
    assert.ok(url.startsWith('/generated/raw/library/pcrs/')&&!/[?#\\\0]/u.test(url)&&!/%(?:2f|5c)/iu.test(url),'Native download must name a physical original PCR file');
    const decoded=decodeURIComponent(url),parts=decoded.split('/');assert.ok(parts.length>=9&&parts.slice(1).every(part=>part!==''&&part!=='.'&&part!=='..'),'Unsafe original download path');
    assert.equal(path.posix.basename(decoded),name,'Native download filename differs from its physical file');
    const key=decoded.slice(1);const rawEntry=rawEntries.get(url);let emitted=rawEntry?{path:key,bytes:rawEntry.bytes,sha256:rawEntry.sha256}:checked.get(key);
    if(!emitted){emitted=files.get(key);assert.ok(emitted,'Native download target is absent from export');const bytes=readRegular(exported.root,key);assert.equal(bytes.length,emitted.bytes);assert.equal(hash(bytes),emitted.sha256);checked.set(key,emitted);}
    candidate={route,url,name:name!,bytes:emitted.bytes,sha256:emitted.sha256,transport:'physical'};
   }
   if(candidate.bytes>(native.get(candidate.name)?.bytes??-1))native.set(candidate.name,candidate);
  }
 }
 return {inline:INLINE_DOWNLOAD_NAMES.flatMap(name=>{const item=inline.get(name);return item?[item]:[];}),native:INLINE_DOWNLOAD_NAMES.flatMap(name=>{const item=native.get(name);return item?[item]:[];})};
}
export function findInlineDownloads(exported:SiteExport):InlineDownload[]{return scanDownloads(exported,false).inline;}
export function findInlineDownload(exported:SiteExport,name = 'manifest.yaml'):InlineDownload|undefined {return findInlineDownloads(exported).find(item=>item.name===name);}
function requireNativeSamples(samples:NativeDownload[]):NativeDownload[]{for(const name of INLINE_DOWNLOAD_NAMES)assert.ok(samples.some(item=>item.name===name),'Missing native no-JavaScript sample: '+name);return samples;}
export function findNativeDownloads(exported:SiteExport):NativeDownload[]{return requireNativeSamples(scanDownloads(exported,true).native);}
export interface NativeDownloadSuccess {url:string;filename:string;bytes:number;sha256:string;failure:null}
/** A browser's download conversion is distinct from prefetch cancellation and needs completed exact bytes. */
export function isNativeDownloadCancellation(request:CancelledRequest,expected:NativeDownload,success:NativeDownloadSuccess,origin:string):boolean {
 try {return expected.transport==='physical'&&cancellationReasons[request.engine]?.includes(request.reason)===true
  &&request.method==='GET'&&request.isNavigationRequest===true&&request.resourceType==='document'
  &&(request.status===undefined||(request.status>=200&&request.status<300))&&request.url===success.url
  &&request.url===new URL(expected.url,origin).href&&success.failure===null&&success.filename===expected.name
  &&success.bytes===expected.bytes&&success.sha256===expected.sha256;}catch{return false;}
}
export interface NativeScriptPreload {url:string;path:string;bytes:number;sha256:string}
export interface DisabledScriptPreloadContext {javaScriptEnabled:boolean;pageUrl:string;noCspPolicy:boolean;preloads:readonly NativeScriptPreload[]}
/** Bind actual declarative preload URLs to regular JavaScript assets, never to a route-shaped guess. */
export function bindNativeScriptPreloads(root:string,origin:string,urls:readonly string[]):NativeScriptPreload[] {
 const result=new Map<string,NativeScriptPreload>();
 for(const value of urls){const url=new URL(value);if(url.origin!==new URL(origin).origin||url.username||url.password||/%(?:2f|5c)/iu.test(url.pathname))failure('SITE_EXPORT_PATH','Script preload must name a safe same-origin export asset.');
  if(url.search||url.hash||!/\.(?:m?js)$/u.test(url.pathname))continue;
  const decoded=decodeURIComponent(url.pathname);if(decoded.includes('\\')||decoded.includes('\0')||decoded.split('/').some(part=>part==='.'||part==='..'))failure('SITE_EXPORT_PATH','Script preload path escapes its export binding.');
  const key=decoded.slice(1),bytes=readRegular(root,key);result.set(url.href,{url:url.href,path:key,bytes:bytes.length,sha256:hash(bytes)});
 }return [...result.values()];
}
/** Chromium reports intentionally disabled declarative script preloads as CSP blocks. */
export function isExpectedDisabledScriptPreload(request:CancelledRequest,context:DisabledScriptPreloadContext):boolean {
 try {return context.javaScriptEnabled===false&&context.noCspPolicy===true&&request.engine==='chromium'
  &&request.reason==='csp'&&request.method==='GET'&&request.resourceType==='script'&&request.isNavigationRequest===false&&request.status===undefined
  &&request.startPhase==='native-download-page'&&request.failurePhase==='native-download-page'&&request.actualUrl===context.pageUrl
  &&new URL(request.url).origin===new URL(context.pageUrl).origin&&context.preloads.some(preload=>preload.url===request.url);
 }catch{return false;}
}
export async function checkNativeDownload(browser:Browser,engine:SiteBrowserEngine,origin:string,selected:NativeDownload,root:string) {
 const context=await browser.newContext({javaScriptEnabled:false,acceptDownloads:true});
 try {
  const page=await context.newPage(),failedRequests:CancelledRequest[]=[],prefetchUrls:string[]=[],errors:string[]=[],consoleErrors:string[]=[];
  const trace=observeSiteRequests(page,{engine,viewport:'native-download'},failedRequests,prefetchUrls);
  page.on('pageerror',error=>errors.push(error.message));page.on('response',response=>{if(response.status()>=400)errors.push('HTTP '+response.status()+': '+response.url());});
  page.on('console',message=>{if(message.type()==='error'&&/content[- ]security[- ]policy|\bcsp\b/iu.test(message.text()))consoleErrors.push(message.text());});
  try {
   trace.setPhase('native-download-page');const response=await page.goto(origin+selected.route);assert.equal(response?.status(),200);assert.ok(response);
   const headers=await response.allHeaders(),metaPolicies=await page.locator('meta[http-equiv]').evaluateAll(elements=>elements.map(element=>element.getAttribute('http-equiv')?.toLowerCase()));
   const noCspPolicy=headers['content-security-policy']===undefined&&headers['content-security-policy-report-only']===undefined&&!metaPolicies.some(value=>value==='content-security-policy'||value==='content-security-policy-report-only');
   const scriptPreloads=bindNativeScriptPreloads(root,origin,await page.locator('link[rel~="preload"][as="script"],link[rel~="modulepreload"]').evaluateAll(elements=>elements.map(element=>(element as HTMLLinkElement).href)));
   const disabledScriptContext:DisabledScriptPreloadContext={javaScriptEnabled:false,pageUrl:origin+selected.route,noCspPolicy,preloads:scriptPreloads};
   const anchor=page.locator('a.pcr-download-name').filter({hasText:selected.name});
   let target=anchor.first();for(let index=0;index<await anchor.count();index++){const candidate=anchor.nth(index);if(await candidate.getAttribute('href')===selected.url){target=candidate;break;}}
   assert.equal(await target.getAttribute('href'),selected.url);assert.equal(await target.getAttribute('download'),selected.name);
   trace.setPhase('native-download-click');const pending=page.waitForEvent('download');await target.click();const download=await pending;
   assert.equal(download.url(),selected.transport==='physical'?new URL(selected.url,origin).href:selected.url);assert.equal(download.suggestedFilename(),selected.name);assert.equal(await download.failure(),null);
   const downloaded=await download.path();assert.ok(downloaded);const bytes=readFileSync(downloaded);assert.equal(bytes.length,selected.bytes);assert.equal(hash(bytes),selected.sha256);
   const success:NativeDownloadSuccess={url:download.url(),filename:download.suggestedFilename(),bytes:bytes.length,sha256:hash(bytes),failure:null};
   const downloadCancellations=failedRequests.filter(request=>isNativeDownloadCancellation(request,selected,success,origin));
   const expectedDisabledScriptPreloads=failedRequests.filter(request=>isExpectedDisabledScriptPreload(request,disabledScriptContext));
   assert.deepEqual(failedRequests.filter(request=>!isNativeDownloadCancellation(request,selected,success,origin)&&!isExpectedDisabledScriptPreload(request,disabledScriptContext)),[],'Unclassified request failure during native download');assert.deepEqual(errors,[]);assert.deepEqual(consoleErrors,[],'Browser reported a native-page CSP violation');
   return {route:selected.route,javaScriptEnabled:false,filename:success.filename,bytes:success.bytes,sha256:success.sha256,url:selected.url,actualUrl:success.url,transport:selected.transport,downloadCancellations,requestFailures:failedRequests,expectedDisabledScriptPreloads,scriptPreloads,noCspPolicy,consoleErrors};
  }finally{trace.stop();}
 }finally{await context.close();}
}
export type SiteBrowserEngine = 'chromium'|'firefox'|'webkit';
export interface CancelledRequest {
 engine:SiteBrowserEngine;url:string;reason:string;method:string;headers:Record<string,string>;
 resourceType:string;isNavigationRequest:boolean;status?:number|undefined;
 startedAtMs?:number|null;failedAtMs?:number;startPhase?:string|null;failurePhase?:string;actualUrl?:string;viewport?:string;
}
const cancellationReasons:Record<SiteBrowserEngine,readonly string[]>={chromium:['net::ERR_ABORTED'],firefox:['NS_BINDING_ABORTED'],webkit:['cancelled','Load request cancelled']};
export function isCancelledSitePrefetch(request:CancelledRequest,prefetchUrls:readonly string[]):boolean {
 if(!cancellationReasons[request.engine]?.includes(request.reason)||request.isNavigationRequest!==false
  ||!['fetch','xhr','other'].includes(request.resourceType)||!['GET','HEAD'].includes(request.method)
  ||(request.status!==undefined&&(request.status<200||request.status>=300)))return false;
 if(request.headers['next-router-prefetch']==='1'||request.headers['purpose']==='prefetch'||/(?:^|[;\s,])prefetch(?:$|[;\s,])/u.test(request.headers['sec-purpose']??''))return true;
 // A cancelled successful HEAD probe requires an observed explicit segment
 // prefetch on this page. A route-looking URL alone is never prefetch evidence.
 if(request.method!=='HEAD'||request.status!==200)return false;
 try {const probe=new URL(request.url);return prefetchUrls.some(value=>{const next=new URL(value);return next.origin===probe.origin&&next.pathname===probe.pathname.replace(/\/?$/u,'/')+'__next._tree.txt';});}catch{return false;}
}
type FailureRequest = Pick<Request,'url'|'failure'|'method'|'headers'|'resourceType'|'isNavigationRequest'>;
interface FailureContext {engine:SiteBrowserEngine;viewport:string;startedAtMs:number|null;failedAtMs:number;startPhase:string|null;failurePhase:string;actualUrl:string}
/** Retain classification evidence without collecting cookies or arbitrary headers. */
export function captureCancelledSiteRequest(request:FailureRequest,context:FailureContext,status?:number):CancelledRequest {
 const headers=request.headers(),selected:Record<string,string>={};
 for(const key of ['next-router-prefetch','next-router-segment-prefetch','rsc','purpose','sec-purpose','sec-fetch-mode','sec-fetch-dest'])if(headers[key]!==undefined)selected[key]=headers[key];
 return {engine:context.engine,viewport:context.viewport,startedAtMs:context.startedAtMs,failedAtMs:context.failedAtMs,startPhase:context.startPhase,failurePhase:context.failurePhase,actualUrl:context.actualUrl,url:request.url(),reason:request.failure()?.errorText??'unknown',method:request.method(),headers:selected,resourceType:request.resourceType(),isNavigationRequest:request.isNavigationRequest(),status};
}
function observeSiteRequests(page:Page,context:{engine:SiteBrowserEngine;viewport:string},failedRequests:CancelledRequest[],prefetchUrls:string[]) {
 let phase='page-check';const starts=new WeakMap<Request,{at:number;phase:string}>(),responses=new WeakMap<Request,number>();
 const started=(request:Request)=>{starts.set(request,{at:Date.now(),phase});if(request.headers()['next-router-prefetch']==='1'&&!request.isNavigationRequest()&&request.method()==='GET'&&['fetch','xhr','other'].includes(request.resourceType()))prefetchUrls.push(request.url());};
 const response=(received:Response)=>responses.set(received.request(),received.status());
 const failed=(request:Request)=>{const start=starts.get(request);failedRequests.push(captureCancelledSiteRequest(request,{...context,startedAtMs:start?.at??null,failedAtMs:Date.now(),startPhase:start?.phase??null,failurePhase:phase,actualUrl:page.url()},responses.get(request)));};
 page.on('request',started);page.on('response',response);page.on('requestfailed',failed);
 return {setPhase(value:string){phase=value;},stop(){page.off('request',started);page.off('response',response);page.off('requestfailed',failed);}};
}
interface BrowserEvidence {engine:string;engineVersion:string;viewport:string;route:SiteRoute;assertions:string[];errors:string[];ignoredPrefetchAborts:string[];requestFailures:CancelledRequest[];prefetchUrls:string[];screenshot:string;screenshots?:string[];diagnosticError?:string;search?:{query:string;hits:number;workerUrls:string[];phase?:string};failure?:string;consoleErrors?:{text:string;url:string}[];omittedConsoleErrors?:number;searchFailureDiagnostics?:SiteSearchFailureDiagnostics}
export type FailureObservation<T>={status:'observed';value:T}|{status:'unavailable';reason:'timeout'|'evaluation-failed'};
export interface SiteSearchFailureDiagnostics {
 schema:'tiangong-pcr.site-search-failure.v1';
 page:FailureObservation<{path:string;language:string;visibility:string;query:string|null;footerCount:number;errorCount:number;optionCount:number;status:string[]}>;
 workers:{path:string;observation:FailureObservation<{resources:{path:string;initiatorType:string;startTimeMs:number;durationMs:number;responseStartMs:number;responseEndMs:number;transferBytes:number;decodedBytes:number}[]}>}[];
}
/** Failure-only observation; its fixed bound cannot extend or replace acceptance. */
export async function observeSiteFailure<T>(read:()=>Promise<T>,budgetMs=2000):Promise<FailureObservation<T>> {
 if(!Number.isInteger(budgetMs)||budgetMs<1||budgetMs>2000)throw Error('Invalid diagnostic observation budget.');
 let timer:ReturnType<typeof setTimeout>|undefined;
 try{return await Promise.race([
  Promise.resolve().then(read).then(value=>({status:'observed',value}) as const,()=>({status:'unavailable',reason:'evaluation-failed'}) as const),
  new Promise<FailureObservation<T>>(resolve=>{timer=setTimeout(()=>resolve({status:'unavailable',reason:'timeout'}),budgetMs);}),
 ]);}finally{if(timer!==undefined)clearTimeout(timer);}
}
/** Preserve the original failure first. Optional diagnostics cannot make it pass. */
export function recordSiteBrowserFailure(evidence:BrowserEvidence,error:unknown,consoleErrors:readonly {text:string;url:string}[],errorsAlreadyChecked=false):void {
 evidence.failure=message(error)||'Browser case failed without an error message.';
 const bounded=consoleErrors.slice(0,32).map(row=>({text:row.text.slice(0,4096),url:row.url.slice(0,2048)}));
 evidence.consoleErrors=bounded;evidence.omittedConsoleErrors=consoleErrors.length-bounded.length;
 if(!errorsAlreadyChecked){try{assertSiteBrowserErrors(evidence,bounded);}catch{/* Errors stay fatal in this already-failed case; retain its original reason. */}}
}
function diagnosticPath(value:string):string {try{const url=new URL(value);return ['http:','https:'].includes(url.protocol)?url.pathname.slice(0,512):'[non-http]';}catch{return '[invalid-url]';}}
export async function captureSiteSearchFailure(page:Page,evidence:BrowserEvidence):Promise<void> {
 if(!evidence.search)return;
 const pageState=observeSiteFailure(()=>page.evaluate(()=>{
  const dialog=document.querySelector('[data-pcr-search]'),input=dialog?.querySelector<HTMLInputElement>('[role="combobox"]');
  return {path:location.pathname.slice(0,512),language:document.documentElement.lang.slice(0,64),visibility:document.visibilityState,
   query:input?.value.slice(0,1024)??null,footerCount:dialog?.querySelectorAll('.pcr-search-footer').length??0,errorCount:dialog?.querySelectorAll('.pcr-search-error').length??0,
   optionCount:dialog?.querySelectorAll('[role="option"]').length??0,status:Array.from(dialog?.querySelectorAll('[role="status"],[role="alert"]')??[]).slice(0,4).map(node=>(node.textContent??'').slice(0,1024))};
 }));
 const workers=page.workers().slice(0,2).map(async worker=>({path:diagnosticPath(worker.url()),observation:await observeSiteFailure(()=>worker.evaluate(()=>({
  resources:performance.getEntriesByType('resource').slice(-32).map(entry=>{
   const row=entry as PerformanceResourceTiming;
   let path='[invalid-url]';try{const url=new URL(row.name);path=['http:','https:'].includes(url.protocol)?url.pathname.slice(0,512):'[non-http]';}catch{}
   return {path,initiatorType:row.initiatorType.slice(0,64),startTimeMs:row.startTime,durationMs:row.duration,responseStartMs:row.responseStart,responseEndMs:row.responseEnd,transferBytes:row.transferSize,decodedBytes:row.decodedBodySize};
  }),
 })))}));
 const [observedPage,observedWorkers]=await Promise.all([pageState,Promise.all(workers)]);
 evidence.searchFailureDiagnostics={schema:'tiangong-pcr.site-search-failure.v1',page:observedPage,workers:observedWorkers};
}
/** Apply the unchanged fatal-error policy to the complete observed case evidence. */
export function assertSiteBrowserErrors(evidence:BrowserEvidence,consoleErrors:readonly {text:string;url:string}[]):void {
 for(const request of evidence.requestFailures){if(isCancelledSitePrefetch(request,evidence.prefetchUrls))evidence.ignoredPrefetchAborts.push(request.url);else evidence.errors.push(`requestfailed: ${request.reason}: ${request.method} ${request.url}`);}
 for(const error of consoleErrors){if(!(error.text.includes('net::ERR_ABORTED')&&evidence.ignoredPrefetchAborts.includes(error.url)))evidence.errors.push('console: '+error.text+' '+error.url);}
 assert.deepEqual(evidence.errors,[],'Browser reported errors');
}
interface LanguagePreferenceEvidence {engine:SiteBrowserEngine;viewport:string;checks:string[];ignoredPrefetchAborts:string[];requestFailures:CancelledRequest[];prefetchUrls:string[]}
function message(error:unknown){return error instanceof Error?error.message:String(error);}
async function captureSiteEvidence(page:Page,report:string,file:string):Promise<string[]> {
 const size=await page.evaluate(()=>({height:document.documentElement.scrollHeight,viewport:window.innerHeight}));
 if(size.height<=16_000){await page.screenshot({path:path.join(report,file),fullPage:true});return [file];}
 const names:string[]=[];for(const [label,y] of [['top',0],['middle',Math.floor((size.height-size.viewport)/2)],['bottom',size.height-size.viewport]] as const){await page.evaluate(position=>window.scrollTo(0,position),y);await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));const name=label==='top'?file:file.replace(/\.png$/u,'-'+label+'.png');await page.screenshot({path:path.join(report,name),fullPage:false});names.push(name);}
 await page.evaluate(()=>window.scrollTo(0,0));await page.waitForLoadState('networkidle');return names;
}
async function checkPage(page:Page,origin:string,route:SiteRoute,viewport:string,evidence:BrowserEvidence,exported:SiteExport){
 const response=await page.goto(origin+route.path,{waitUntil:'networkidle',timeout:45_000});assert.equal(response?.status(),200);await page.locator('h1').first().waitFor();
 evidence.assertions.push('HTTP 200 and rendered h1');
 const expectedLocale=route.locale==='default'?'zh':route.locale;
 const brand=expectedLocale==='zh'?'天工产品类别规则':'TianGong PCR';assert.equal(await page.locator('.pcr-brand-name').first().innerText(),brand);evidence.assertions.push('locale brand');
 const dimensions=await page.evaluate(()=>({viewport:window.innerWidth,width:document.documentElement.scrollWidth}));assert.ok(dimensions.width<=dimensions.viewport+1,`Horizontal overflow: ${dimensions.width} > ${dimensions.viewport}`);evidence.assertions.push('no horizontal overflow');
 if(route.kind==='guide'){
  const guide=gettingStartedGuide(expectedLocale),chinese=expectedLocale==='zh',button=chinese?'复制 Agent 提示词':'Copy Agent prompt';
  const prompt=await page.locator('#getting-started-content pre code').first().textContent();assert.ok(prompt?.includes(chinese?'创建 [产品] 的 LCA 数据':'help me create LCA data for [product]'));
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async(text:string)=>{document.documentElement.dataset.copiedPrompt=text;}}}));
  await page.getByRole('button',{name:button,exact:true}).click();await page.getByRole('status').filter({hasText:chinese?'提示词已复制':'Agent prompt copied.'}).waitFor();assert.equal(await page.locator('html').getAttribute('data-copied-prompt'),prompt);evidence.assertions.push('copy invokes clipboard with exact displayed Agent prompt');
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new Error('Clipboard denied');}}}));
  await page.getByRole('button',{name:button,exact:true}).click();await page.getByRole('status').filter({hasText:chinese?'无法自动复制':'Copy was unavailable.'}).waitFor();evidence.assertions.push('clipboard denial shows manual-copy fallback');
  assert.equal(await page.getByRole('link',{name:chinese?'阅读 Markdown':'Read Markdown',exact:true}).getAttribute('href'),guide.rawUrl);
 }
 if(route.kind==='pcr'||route.kind==='history'){
  const inspector=page.locator('.pcr-inspector'),key=await inspector.getAttribute('data-record-key');
  const usesOriginals = await inspector.getAttribute('data-inspector-transport') === 'source-yaml-v1';
  const sources = usesOriginals ? await page.locator('a.pcr-download-name[download]').evaluateAll(links =>
   links.map(node => {
    const link = node as HTMLAnchorElement;
    return {name: link.download, url: link.href, sha256: link.closest('li')?.querySelector('[title]')?.getAttribute('title')};
   })) : [];
  const readOriginal = (names: string[]) => {
   const matches = sources.filter(source => names.includes(source.name));
   assert.equal(matches.length, 1);
   const source = matches[0]!;
   return page.waitForResponse(response => response.url() === source.url && response.request().method() === 'GET')
    .then(async response => {
     assert.equal(response.status(), 200);
     const bytes = await response.body();
     assert.equal('sha256:' + hash(bytes), source.sha256);
     return bytes;
    });
  };
  const received = usesOriginals
   ? Promise.all([readOriginal(['manifest.yaml', 'manifest.snapshot.yaml']), readOriginal(['structured.yaml'])])
     .then(([manifest, structured]) => { assert(key); return decodeInspectorSources(key, manifest, structured); })
   : page.waitForResponse(response => new URL(response.url()).pathname.startsWith('/generated/data/') && response.request().method() === 'GET')
     .then(async response => { assert.equal(response.status(), 200); return decodeRecordData(await response.json(), key ?? undefined); });
  const [data] = await Promise.all([received, inspector.getByRole('button',{name:expectedLocale==='zh'?'加载完整字段':'Load complete fields',exact:true}).click()]);
  for(const section of ['manifest','structured'])await inspector.locator('[data-field-section="'+section+'"]').waitFor();
  assert.equal(await inspector.locator('[data-field-path="manifest.id"] .pcr-field-value').textContent(),String(data.manifest.id));
  if (Object.hasOwn(data.manifest, "version")) assert.equal(await inspector.locator('[data-field-path="manifest.version"] .pcr-field-value').textContent(),String(data.manifest.version));
  evidence.assertions.push('on-demand field inspector restores its exact current or historical record from shipped data');
 }
 if(route.kind!=='home'){
  const toc=await page.evaluate(()=>Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')).filter(a=>a.getAttribute('href')!=='#').map(a=>({href:a.getAttribute('href')!,found:!!document.getElementById(decodeURIComponent(a.hash.slice(1)))})));
  if(route.kind==='pcr')assert.ok(toc.length>0,'Document must expose anchors');assert.ok(toc.every(anchor=>anchor.found),'TOC/local anchor points to a missing element');evidence.assertions.push(`local TOC anchors resolve (${toc.length})`);
  if(viewport==='mobile'){await page.getByRole('button',{name:expectedLocale==='zh'?'打开侧栏':'Open sidebar',exact:true}).first().click();await page.locator('#nd-sidebar-mobile').waitFor({state:'visible'});}
  const mainLinks=await page.locator((viewport==='mobile'?'#nd-sidebar-mobile':'#nd-sidebar')+' a[href]').evaluateAll(links=>links.map(link=>link.getAttribute('href')!));
  for(const target of [gettingStartedGuide(expectedLocale).url,`/${expectedLocale}/docs/pcr/`])assert.equal(mainLinks.filter(href=>href===target).length,1,'Main documentation entry must appear exactly once: '+target);
  assert.equal(mainLinks.filter(href=>href.startsWith(`/${expectedLocale}/docs/coverage/`)).length,1,'Classification coverage must appear once');evidence.assertions.push('single guide, library and coverage sidebar entries');
  const sidebar=await page.locator((viewport==='mobile'?'#nd-sidebar-mobile':'#nd-sidebar')+' a[href]').evaluateAll(links=>links.map(link=>link.getAttribute('href')!).filter(href=>/^\/(?:en|zh)\/docs\/pcr\/[^/]+\/[^/]+\/[^/]+\/?$/u.test(href)));
  if(route.kind==='pcr')assert.ok(sidebar.length>0,'Sidebar must expose PCR leaf links');for(const href of sidebar)assert.ok(exported.files.some(file=>file.path===href.replace(/^\//u,'').replace(/\/?$/u,'/')+'index.html'),'Missing sidebar leaf '+href);evidence.assertions.push(`sidebar PCR leaves resolve (${sidebar.length})`);
  if(viewport==='mobile'){await page.locator('#nd-sidebar-mobile').getByRole('button',{name:expectedLocale==='zh'?'关闭侧栏':'Close sidebar',exact:true}).click();await page.locator('#nd-sidebar-mobile').waitFor({state:'hidden'});evidence.assertions.push('mobile sidebar opens and closes');}
 }
}
export async function checkSearch(page:Page,route:SiteRoute,evidence:BrowserEvidence,targeted=false){
 const locale=route.locale==='zh'?'zh':'en',heading=await page.locator('h1').first().innerText();
 const query=targeted?heading:locale==='zh'?(heading.match(/[\p{Script=Han}]{2,}/u)?.[0].slice(0,2)??'产品'):(heading.match(/[A-Za-z]{3,}/u)?.[0]??'PCR');
 const workers:string[]=[];evidence.search={query,hits:0,workerUrls:workers,phase:'opening'};page.on('worker',worker=>workers.push(worker.url()));
 const triggers=page.locator('button[data-search], button[data-search-full]');let clicked=false;for(let i=0;i<await triggers.count();i++){const trigger=triggers.nth(i);if(await trigger.evaluate(button=>{const rect=button.getBoundingClientRect();const hit=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);return rect.width>0&&rect.height>0&&hit!==null&&button.contains(hit);})){await trigger.click();clicked=true;break;}}assert.ok(clicked,'No unobstructed search trigger');
 const dialog=page.locator('[data-pcr-search]');await dialog.waitFor({state:'visible'});await page.getByLabel(locale==='zh'?'搜索 PCR、领域或关键词…':'Search PCRs, domains, or keywords…',{exact:true}).fill(query);
 evidence.search.phase='awaiting-terminal-state';await page.waitForFunction(()=>{const dialog=document.querySelector('[data-pcr-search]');return !!dialog?.querySelector('.pcr-search-footer, .pcr-search-error')||/^(没有匹配的 PCR|No PCR matches)/u.test(dialog?.querySelector('[role="status"]')?.textContent??'');},{},{timeout:45_000});assert.ok(await dialog.locator('.pcr-search-footer').count(),`Search returned no results for ${query}: ${await dialog.innerText()}`);const options=dialog.getByRole('listbox').getByRole('option');const hits=await options.count();assert.ok(hits>0,'Search must return actual result options');assert.ok(workers.some(url=>new URL(url,page.url()).href===new URL('/generated/search-worker.mjs',page.url()).href),'Search must use the emitted Worker');
 assert.doesNotMatch((await options.allTextContents()).join('\n'),/<\/?mark>/u,'Search titles must not display injected highlight markup');
 const input=dialog.getByRole('combobox');await input.press('ArrowDown');const active=await input.getAttribute('aria-activedescendant');assert.ok(active,'Keyboard search must identify an active result');assert.equal(await options.evaluateAll((items,id)=>items.filter(item=>item.id===id&&item.getAttribute('aria-selected')==='true').length,active),1,'Active search result must be a selected option');
 evidence.search={query,hits,workerUrls:workers,phase:'result-navigation'};evidence.assertions.push('emitted Worker returns semantic search options without injected markup','keyboard search selects an accessible option');const origin=new URL(page.url()).origin;await (targeted?options.filter({hasText:heading}).first():options.first()).click();await page.waitForLoadState('networkidle');assert.equal(new URL(page.url()).origin,origin);assert.ok(new URL(page.url()).pathname.startsWith(`/${locale}/docs/`));await page.locator('h1').first().waitFor();if(targeted)assert.equal(new URL(page.url()).pathname,route.path,'Search must navigate to the requested PCR');evidence.assertions.push(targeted?'search result navigates to the exact requested PCR':'search result navigation');
}
/** Exercise the shipped selector and neutral entry rather than a second implementation. */
async function openLanguageSelector(page:Page):Promise<void> {
 const triggers=page.locator('[data-pcr-language-trigger]');
 async function clickVisible(){for(let index=0;index<await triggers.count();index++){const trigger=triggers.nth(index);if(await trigger.isVisible()){await trigger.click();return true;}}return false;}
 if(await clickVisible())return;
 const menus=page.getByRole('button',{name:/^(Toggle menu|切换菜单|Open sidebar|打开侧栏)$/iu});
 for(let index=0;index<await menus.count();index++)if(await menus.nth(index).isVisible()){await menus.nth(index).click();break;}
 await page.waitForFunction(()=>Array.from(document.querySelectorAll<HTMLElement>('[data-pcr-language-trigger]')).some(button=>button.getBoundingClientRect().width>0));
 assert.ok(await clickVisible(),'Language selector must be visible');
}
export async function checkGuideCounterpart(page:Page,origin:string,route:SiteRoute,evidence:BrowserEvidence,setPhase:(phase:string)=>void):Promise<void> {
 const waitForCurrentRequests=currentNetworkIdle(page);
 const counterpart=gettingStartedGuide(route.locale==='zh'?'en':'zh');
 setPhase('guide-counterpart-entry');await page.goto(origin+route.path+'?from=getting-started',{waitUntil:'networkidle'});
 setPhase('guide-counterpart-select');await openLanguageSelector(page);
 const target=origin+counterpart.url+'?from=getting-started';
 const [response]=await Promise.all([
  page.waitForResponse(received=>received.url()===target&&received.request().isNavigationRequest()
   &&received.request().resourceType()==='document'&&received.request().frame()===page.mainFrame()),
  page.getByRole('button',{name:counterpart.locale==='zh'?'中文':'English',exact:true}).last().click(),
 ]);
 assert.equal(response.status(),200);assert.match(response.headers()['content-type']??'',/^text\/html(?:;|$)/iu);
 await page.waitForURL(target);await settleLanguage(page,counterpart.language);
 await page.getByRole('button',{name:counterpart.locale==='zh'?'复制 Agent 提示词':'Copy Agent prompt',exact:true}).waitFor({state:'visible'});
 assert.ok((await page.locator('#getting-started-content pre code').first().textContent())?.includes(counterpart.rawUrl));
 evidence.assertions.push('language selector loads HTTP 200 HTML document for authored guide counterpart and preserves query');
 await waitForCurrentRequests();
 setPhase('guide-counterpart-return');await page.goto(origin+route.path,{waitUntil:'networkidle'});
}
async function settleLanguage(page:Page,language:string):Promise<void> {
 await page.waitForFunction(expected=>document.documentElement.lang===expected,language);
 await page.locator('h1').first().waitFor({state:'visible'});
 await page.waitForLoadState('networkidle');
}
export function emittedLanguageCodes(exported:Pick<SiteExport,'root'|'files'>):Record<string,string> {
 const codes:Record<string,string>={};
 for(const file of exported.files){
  const route=/^([a-z]{2,3}(?:-[a-z0-9]{2,8})*)\/index\.html$/iu.exec(file.path)?.[1];
  if(!route)continue;
  const tag=/<html\b[^>]*\blang=(?:"([^"]+)"|'([^']+)')/iu.exec(readRegular(exported.root,file.path).toString('utf8'));
  const language=tag?.[1]??tag?.[2];assert.ok(language,'Exported locale home must declare its HTML language: '+route);
  codes[route]=language;
 }
 assert.ok(codes.en&&codes.zh,'Qualification requires the emitted English and Chinese homes');
 return codes;
}
/** Bounded probes never call a registered optional language unsupported. */
export function browserLanguageScenarios(languageCodes:Readonly<Record<string,string>>) {
 const supportedBases=new Set([...Object.keys(languageCodes),...Object.values(languageCodes)].map(code=>code.split('-')[0]?.toLowerCase()));
 const unsupported=['fr-FR','ja-JP','ko-KR','ru-RU','ar-SA','hi-IN','sw-KE','eo'].filter(code=>!supportedBases.has(code.split('-')[0]?.toLowerCase())).slice(0,2);
 const inputs:{name:string;languages:string[];saved?:string}[]=[
  {name:'regional English',languages:['en-GB']},
  {name:'ordered regional Chinese',languages:[...unsupported.slice(0,1),'zh-HK','en-US']},
  {name:unsupported.length?'unsupported language fallback':'missing browser language fallback',languages:unsupported},
  {name:'invalid saved preference',languages:['en-US'],saved:'deleted-language'},
  {name:'saved English overrides Chinese browser',languages:['zh-CN'],saved:'en'},
  {name:'saved Chinese overrides English browser',languages:['en-GB'],saved:'zh'},
 ];
 return inputs.map(scenario=>{
  const route=preferredRoute(languageCodes,scenario.languages,scenario.saved??null),language=languageCodes[route];
  assert.ok(language,'Browser scenario must resolve to an emitted language');
  return {...scenario,expected:route==='zh'?'/':`/${route}/`,htmlLanguage:language};
 });
}
/** Lifecycle idle can precede later resource work. Observe current requests before leaving. */
function currentNetworkIdle(page:Page):()=>Promise<void> {
 const active=new Set<Request>();let lastActivity=Date.now();
 page.on('request',request=>{active.add(request);lastActivity=Date.now();});
 const finished=(request:Request)=>{active.delete(request);lastActivity=Date.now();};
 page.on('requestfinished',finished);page.on('requestfailed',finished);
 return async()=>{
  await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const deadline=Date.now()+30_000;
  while(active.size>0||Date.now()-lastActivity<500){assert.ok(Date.now()<deadline,'Current browser requests did not settle');await new Promise<void>(resolve=>setTimeout(resolve,50));}
 };
}
async function checkLanguagePreferences(browser:Browser,origin:string,viewport:{width:number;height:number},documentPath:string,languageCodes:Readonly<Record<string,string>>,evidence:LanguagePreferenceEvidence):Promise<void> {
 const {checks}=evidence;
 for(const scenario of browserLanguageScenarios(languageCodes)){
  const context=await browser.newContext({viewport,locale:scenario.languages[0]??languageCodes.en!});
  try {
   await context.addInitScript(({languages,saved,key})=>{
    Object.defineProperty(navigator,'languages',{configurable:true,get:()=>languages});
    Object.defineProperty(navigator,'language',{configurable:true,get:()=>languages[0]??''});
    if(saved)window.localStorage.setItem(key,saved);
   },{languages:[...scenario.languages],saved:scenario.saved??null,key:LANGUAGE_PREFERENCE_KEY});
   const page=await context.newPage();await page.goto(origin+'/?from=language-check#reader',{waitUntil:'networkidle'});
   await page.waitForURL(origin+scenario.expected+'?from=language-check#reader');
   await settleLanguage(page,scenario.htmlLanguage);
   assert.equal(await page.evaluate(key=>window.localStorage.getItem(key),LANGUAGE_PREFERENCE_KEY),scenario.saved??null,'Automatic detection must not save a preference');
   checks.push(scenario.name+' preserves query/fragment without persisting detection');
  }finally{await context.close();}
 }
 const context=await browser.newContext({viewport,locale:'en-US'});
 try {
  const page=await context.newPage();await page.goto(origin+'/en/?from=manual#reader',{waitUntil:'networkidle'});
  async function selectLanguage(name:string){
   await openLanguageSelector(page);await page.getByRole('button',{name,exact:true}).last().click();await page.waitForLoadState('networkidle');
  }
  await selectLanguage('中文');await page.waitForURL(origin+'/zh/?from=manual#reader');
  await settleLanguage(page,languageCodes.zh!);
  assert.equal(await page.evaluate(key=>window.localStorage.getItem(key),LANGUAGE_PREFERENCE_KEY),'zh');
  await page.reload({waitUntil:'networkidle'});assert.equal(new URL(page.url()).pathname,'/zh/');
  checks.push('manual Chinese switch and reload stay explicit and preserve query/fragment');
  await page.goto(origin+'/en/',{waitUntil:'networkidle'});assert.equal(new URL(page.url()).pathname,'/en/');
  assert.equal(await page.evaluate(key=>window.localStorage.getItem(key),LANGUAGE_PREFERENCE_KEY),'zh');
  checks.push('explicit English URL overrides remembered Chinese without changing preference');
  const reopened=await browser.newContext({viewport,locale:'en-US',storageState:await context.storageState()});
  try {const next=await reopened.newPage();await next.goto(origin+'/',{waitUntil:'networkidle'});assert.equal(new URL(next.url()).pathname,'/');checks.push('reopened browser restores manual Chinese over English browser language');}finally{await reopened.close();}
  await page.goto(origin+documentPath+'?from=document#reader',{waitUntil:'networkidle'});
  assert.equal(new URL(page.url()).pathname,documentPath,'Explicit document language must override saved preference');
  await selectLanguage('中文');await page.waitForURL(origin+documentPath.replace(/^\/en\//u,'/zh/')+'?from=document#reader');
  await settleLanguage(page,languageCodes.zh!);
  checks.push('manual document switch retains verified counterpart identity, query and fragment');
  await page.goto(origin+'/en/',{waitUntil:'networkidle'});
  await selectLanguage('English');assert.equal(await page.evaluate(key=>window.localStorage.getItem(key),LANGUAGE_PREFERENCE_KEY),'en');
  await page.goto(origin+'/',{waitUntil:'networkidle'});await page.waitForURL(origin+'/en/');checks.push('manual English selection persists for next neutral entry');
 }finally{await context.close();}
 await checkBlockedStorageLanguagePreference(browser,origin,viewport,languageCodes,evidence);
}
/** Exercise storage denial against the shipped selector; phase observation never changes error policy. */
export async function checkBlockedStorageLanguagePreference(browser:Browser,origin:string,viewport:{width:number;height:number},languageCodes:Readonly<Record<string,string>>,evidence:LanguagePreferenceEvidence,observePhase:(phase:string)=>void=()=>{}):Promise<void>{
 const {checks,ignoredPrefetchAborts,requestFailures:failedRequests,prefetchUrls}=evidence;
 const blocked=await browser.newContext({viewport,locale:'en-US'});
 try {
  await blocked.addInitScript(()=>{Object.defineProperty(window,'localStorage',{configurable:true,get:()=>{throw new Error('Storage blocked for qualification');}});});
  const page=await blocked.newPage(),errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  const trace=observeSiteRequests(page,{engine:evidence.engine,viewport:evidence.viewport},failedRequests,prefetchUrls);
  const setPhase=(value:string)=>{trace.setPhase(value);observePhase(value);};setPhase('blocked-storage-entry');
  try {const waitForCurrentRequests=currentNetworkIdle(page);
  await page.goto(origin+'/',{waitUntil:'networkidle'});await page.waitForURL(origin+'/en/');
  await settleLanguage(page,languageCodes.en!);
  setPhase('blocked-storage-select');await openLanguageSelector(page);
  setPhase('blocked-storage-menu-ready');
  // Same-document entry and opening the menu can start work after lifecycle idle.
  // Finish those requests before the qualifier intentionally replaces the document.
  await waitForCurrentRequests();
  setPhase('blocked-storage-navigate');
  await page.getByRole('button',{name:'中文',exact:true}).last().click();await page.waitForURL(origin+'/zh/');await settleLanguage(page,languageCodes.zh!);await waitForCurrentRequests();setPhase('blocked-storage-reload');await page.reload({waitUntil:'networkidle'});
  for(const request of failedRequests)if(isCancelledSitePrefetch(request,prefetchUrls))ignoredPrefetchAborts.push(request.url);
  assert.equal(new URL(page.url()).pathname,'/zh/');assert.deepEqual(errors,[]);assert.deepEqual(failedRequests.filter(request=>!isCancelledSitePrefetch(request,prefetchUrls)),[]);checks.push('blocked storage permits fallback, manual Chinese and localized reload');
  }finally{trace.stop();}
 }finally{await blocked.close();}
}
export interface ChapterCompatibilityEvidence {javascriptEnabled:boolean;engine:string;language:string;oldPath:string;target:string;fragment:string;checks:string[];documentRequests:string[];screenshot:string}
export function publishedCompatibilitySamples(proof:ProviderRuntime,language:string):ProviderRuntime['routes']{
 const first=proof.routes.find(route=>route.from.startsWith('/'+language+'/'));assert.ok(first,'Published compatibility requires both languages');
 const selected=[first],moves=proof.identityMoves?.filter(move=>move.from.startsWith('/'+language+'/'))??[];
 if(moves.length){
  const root=proof.routes.find(route=>route.from===moves[0]!.from);assert.ok(root,'Identity move requires root browser coverage');selected.push(root);
  const chapter=proof.routes.find(route=>moves.some(move=>route.from.startsWith(move.from+'chapters/')));if(chapter)selected.push(chapter);
 }
 return selected.filter((row,index)=>selected.findIndex(other=>other.from===row.from)===index);
}
export function assertPublishedCompatibilityCoverage(proof:ProviderRuntime,engines:readonly SiteBrowserEngine[],results:readonly ChapterCompatibilityEvidence[]):void {
 const expected:string[]=[];
 const key=(row:Pick<ChapterCompatibilityEvidence,'engine'|'language'|'oldPath'|'target'|'javascriptEnabled'|'fragment'>)=>JSON.stringify([row.engine,row.language,row.oldPath,row.target,row.javascriptEnabled,row.fragment]);
 for(const engine of engines)for(const language of ['en','zh'])for(const row of publishedCompatibilitySamples(proof,language)){
  for(const fragment of ['', '#'+encodeURIComponent(row.anchor)])expected.push(key({engine,language,oldPath:row.from,target:row.to,javascriptEnabled:true,fragment}));
  expected.push(key({engine,language,oldPath:row.from,target:row.to,javascriptEnabled:false,fragment:'#'+encodeURIComponent(row.anchor)}));
 }
 assert.deepEqual(results.map(key).sort(),expected.sort(),'Selected engines must cover every sampled bilingual route, both JavaScript fragments and native access exactly once');
}
export async function checkPublishedChapters(browser:Browser,engine:SiteBrowserEngine,origin:string,proof:ProviderRuntime,report:string):Promise<ChapterCompatibilityEvidence[]>{
 const results:ChapterCompatibilityEvidence[]=[];
 for(const language of ['en','zh']){
  for(const [sample,row] of publishedCompatibilitySamples(proof,language).entries()){
  for(const fragment of ['', '#'+encodeURIComponent(row.anchor)]){
   const context=await browser.newContext({viewport:{width:1440,height:1000},locale:language==='zh'?'zh-CN':'en-US'}),page=await context.newPage();const settled=currentNetworkIdle(page);
   const evidence:BrowserEvidence={engine,engineVersion:browser.version(),viewport:'desktop',route:{kind:'pcr',locale:language==='zh'?'zh':'en',path:row.from},assertions:[],errors:[],ignoredPrefetchAborts:[],requestFailures:[],prefetchUrls:[],screenshot:`${engine}-chapter-${language}-${sample}-${fragment?'fragment':'default'}.png`};
   const consoleErrors:{text:string;url:string}[]=[],documents:string[]=[];const trace=observeSiteRequests(page,{engine,viewport:'desktop'},evidence.requestFailures,evidence.prefetchUrls);
   page.on('pageerror',error=>evidence.errors.push('pageerror: '+error.message));page.on('console',event=>{if(event.type()==='error')consoleErrors.push({text:event.text(),url:event.location().url});});page.on('response',response=>{if(response.status()>=400)evidence.errors.push(`HTTP ${response.status()}: ${response.url()}`);});page.on('request',request=>{if(request.isNavigationRequest()&&request.resourceType()==='document'&&request.frame()===page.mainFrame())documents.push(request.url());});
   const query:string='?compat=%E7%AB%A0%E8%8A%82&repeat=a+b&repeat=%2F&empty=';const expected:string=origin+row.to+query+(fragment||'#'+encodeURIComponent(row.anchor));
   try{
    trace.setPhase('published-chapter-entry');const response=await page.goto(origin+row.from+query+fragment,{waitUntil:'networkidle'});assert.equal(response?.status(),200);await page.waitForURL(expected);await settled();
    assert.equal(documents.length,1,'Normalizing a rewritten chapter must not load another document');assert.equal(await page.locator('html').getAttribute('lang'),language==='zh'?'zh-CN':'en-US');assert.equal(new URL(page.url()).search,query);
    await page.waitForFunction(anchor=>{const element=document.getElementById(anchor);if(!element)return false;const box=element.getBoundingClientRect();return box.bottom>0&&box.top<innerHeight;},row.anchor);
    evidence.assertions.push('exact query and fragment/default location','one document request','published chapter anchor visible');await settled();
    trace.setPhase('published-chapter-reload');await page.reload({waitUntil:'networkidle'});assert.equal(page.url(),expected);await settled();
    trace.setPhase('published-chapter-navigation');const catalog='/'+language+'/docs/pcr/';await page.locator('a[href="'+catalog+'"]').filter({visible:true}).first().click();await page.waitForURL(origin+catalog);await settled();
    trace.setPhase('published-chapter-back');await page.goBack({waitUntil:'networkidle'});await page.waitForURL(expected);await settled();trace.setPhase('published-chapter-forward');await page.goForward({waitUntil:'networkidle'});await page.waitForURL(origin+catalog);await settled();
    evidence.assertions.push('reload and actual catalog navigation','back and forward retain canonical path/query/fragment');assertSiteBrowserErrors(evidence,consoleErrors);await page.screenshot({path:path.join(report,evidence.screenshot)});
    results.push({javascriptEnabled:true,engine,language,oldPath:row.from,target:row.to,fragment,checks:evidence.assertions,documentRequests:documents,screenshot:evidence.screenshot});
   }catch(error){writeFileSync(path.join(report,evidence.screenshot+'.json'),JSON.stringify({source:proof.sourceCommit,evidence,consoleErrors,documentRequests:documents,error:message(error)},null,2)+'\n');try{await page.screenshot({path:path.join(report,evidence.screenshot)});}catch{}throw error;}finally{trace.stop();await context.close();}
  }
  const native=await browser.newContext({javaScriptEnabled:false,locale:language==='zh'?'zh-CN':'en-US'});
  try{const page=await native.newPage(),response=await page.goto(origin+row.from+'?native=1#'+encodeURIComponent(row.anchor));assert.equal(response?.status(),200);assert.equal(new URL(page.url()).pathname,row.from);assert.equal(new URL(page.url()).search,'?native=1');assert.ok(await page.evaluate(anchor=>!!document.getElementById(anchor),row.anchor),'Native rewritten content retains the published anchor');const screenshot=`${engine}-chapter-${language}-${sample}-native.png`;await page.screenshot({path:path.join(report,screenshot)});results.push({javascriptEnabled:false,engine,language,oldPath:row.from,target:row.to,fragment:'#'+encodeURIComponent(row.anchor),checks:['JavaScript disabled: rewritten HTML and published explicit fragment available','query and original document URL retained; no fragment-free automatic scroll claimed'],documentRequests:[response!.url()],screenshot});}finally{await native.close();}
  }
 }
 return results;
}

async function checkPagePrefetchResponses(origin:string,samples:readonly NavigationProbe[]):Promise<void>{
 for(const sample of samples){
  const literal=sample.path.replace(encodeURIComponent(PREFETCH_NAME),PREFETCH_NAME);
  for(const url of [sample.path,literal+'?_rsc=sealed-prefetch']){
   const response=await fetch(origin+url,{redirect:'error'});
   assert.equal(response.status,200);
   assert.equal(response.headers.get('content-type'),'text/plain; charset=utf-8');
   assert.equal(response.headers.get('x-content-type-options'),'nosniff');
   assert.equal(response.headers.get('cache-control'),'public, max-age=0, must-revalidate');
   const body=Buffer.from(await response.arrayBuffer());
   assert.equal(body.length,sample.bytes);
   assert.equal('sha256:'+hash(body),sample.sha256);
  }
  const response=await fetch(origin+literal,{method:'HEAD',redirect:'error'});
  assert.equal(response.status,200);
  assert.equal(response.headers.get('content-length'),String(sample.bytes));
  assert.equal((await response.arrayBuffer()).byteLength,0);
 }
}

export async function qualifySiteBrowser(options:SiteBrowserOptions){
 const metadata: unknown = createRequire(import.meta.url)('playwright/package.json');
 if (!object(metadata) || metadata.version !== QUALIFIED_PLAYWRIGHT_VERSION) {
  failure('SITE_BROWSER_RUNTIME', `Qualification requires exact Playwright ${QUALIFIED_PLAYWRIGHT_VERSION}.`);
 }
 const selectedEngines=options.engines?options.engines.map(parseSiteBrowserEngine):[...SITE_BROWSER_ENGINES];
 if(!selectedEngines.length||new Set(selectedEngines).size!==selectedEngines.length)failure('SITE_BROWSER_ARGUMENT','Selected engines must be non-empty and unique.');
 const browserTypes:Record<SiteBrowserEngine,BrowserType>={chromium,firefox,webkit};
 const exported=inspectSiteExport(options.root),languageCodes=emittedLanguageCodes(exported),report=prepareSiteBrowserReport(options.report,exported.root),results:BrowserEvidence[]=[];
 const profileKey='config/site-browser-targets.json';
 let profile:readonly string[]|undefined;
 let targetProfileSha256:string|undefined;
 if(options.sourceRoot&&existsSync(path.join(options.sourceRoot,profileKey))){
  const bytes=readRegular(options.sourceRoot,profileKey),value:unknown=JSON.parse(bytes.toString('utf8'));
  if(!Array.isArray(value)||!value.every((item:unknown):item is string=>typeof item==='string'))failure('SITE_BROWSER_ARGUMENT','Target profile must be a semantic PCR path array.');
  profile=value;targetProfileSha256=hash(bytes);
 }
 const targetPaths=options.targetPcrPaths??profile;
 const targeted=targetPaths?targetedPcrRoutes(targetPaths,exported.files):[];
 exported.routes.push(...targeted.filter(route=>!exported.routes.some(existing=>existing.path===route.path)));
 const chapterCompatibility:ChapterCompatibilityEvidence[]=[];
 const publishedChapterHttp:{from:string;to:string;sha256:string}[]=[];
 const pagePrefetchHttp:NavigationProbe[]=[];
 const languagePreferences:LanguagePreferenceEvidence[]=[];let nativeSamples:NativeDownload[]=[],inlineSamples:InlineDownload[]=[];
 const nativeDownloads:({engine:string}&Awaited<ReturnType<typeof checkNativeDownload>>)[]=[];
 const inlineDownloads:({engine:string}&Awaited<ReturnType<typeof checkNativeDownload>>)[]=[],inlineManifestDownloads:typeof inlineDownloads=[];
 const receipt={schemaVersion:1,operation:'existing-export-browser-qualification',startedAt:new Date().toISOString(),engines:selectedEngines,source:exported.source,export:{root:exported.root,treeSha256:exported.treeSha256,files:exported.files.length,bytes:exported.bytes,unchangedAfterCheck:false},toolSha256:hash(readFileSync(fileURLToPath(import.meta.url))),routes:exported.routes,availability:exported.availability,playwrightVersion:metadata.version,targetProfileSha256,expectedNativeDownloads:0,staticRouteAliases:exported.staticRouteAliases,nativeDownloadNames:nativeSamples.map(item=>item.name),nativeDownloads,results,languagePreferences,chapterCompatibility,publishedChapterHttp,pagePrefetchHttp,inlineManifestAvailable:inlineSamples.some(item=>item.name==='manifest.yaml'),inlineManifestDownloads,inlineDownloadNames:inlineSamples.map(item=>item.name),inlineDownloads,status:'running',completedAt:'',failure:''};
 let rawBlobStore:QualificationBlobStore|undefined;
 try {
 rawBlobStore=options.rawBlobStore??(exported.rawManifest&&options.sourceRoot?createQualificationBlobStore(options.sourceRoot,readRegular(exported.root,RAW_MANIFEST_FILE),{path:'/'+RAW_MANIFEST_FILE,bytes:readRegular(exported.root,RAW_MANIFEST_FILE).length,sha256:'sha256:'+hash(readRegular(exported.root,RAW_MANIFEST_FILE))},assertProductIdentity(readIdentityJson(exported.root,'generated/product-release.json'))):undefined);
 Object.assign(receipt,{rawCas:exported.rawManifest?{manifestSha256:rawBlobStore?.manifestSha256,files:rawBlobStore?.files,objects:rawBlobStore?.objects,staticRawFiles:0,store:'explicit-external-in-memory-same-production-handler'}:null});
const samples=scanDownloads(exported,true);nativeSamples=samples.native;inlineSamples=samples.inline;receipt.nativeDownloadNames=nativeSamples.map(item=>item.name);receipt.inlineDownloadNames=inlineSamples.map(item=>item.name);receipt.inlineManifestAvailable=inlineSamples.some(item=>item.name==='manifest.yaml');requireNativeSamples(nativeSamples);for(const route of targeted){const enPath=route.path.replace(/^\/zh\//u,'/en/');const perPcr=findNativeDownloads({...exported,files:exported.files.filter(file=>!file.path.startsWith('en/docs/pcr/')||file.path===enPath.slice(1)+'index.html')});for(const sample of perPcr)nativeSamples.push({...sample,route:route.path});}receipt.expectedNativeDownloads=selectedEngines.length*nativeSamples.length;await withSiteExportServer(exported.root,async origin=>{
  const boundSource=exported.source.sourceCommit;assert.ok(typeof boundSource==='string');const boundProvider=verifyProviderRuntimeExport(exported.root,boundSource);
  if(boundProvider!==undefined&&Object.hasOwn(boundProvider,'navigationBinding')){
   const navigation=verifyNavigationTrees(exported.root,boundSource,true)!;
   const prefetch=navigationWebProof(navigation).samples.filter(sample=>prefetchRequestPath(sample.path));
   await checkPagePrefetchResponses(origin,prefetch);pagePrefetchHttp.push(...prefetch);
  }
  if(boundProvider)for(const route of boundProvider.routes){const response=await fetch(origin+route.from+'?compat=a+b&compat=%2F');assert.equal(response.status,200);const body=Buffer.from(await response.arrayBuffer()),expected=readRegular(exported.root,decodeURIComponent(route.to.slice(1))+'index.html');assert.ok(body.equals(expected),'Rewritten published document differs from target: '+route.from);publishedChapterHttp.push({from:route.from,to:route.to,sha256:hash(body)});}
  for(const name of selectedEngines){const browser=await browserTypes[name].launch({headless:true});
   try {const chapterSource=exported.source.sourceCommit;assert.ok(typeof chapterSource==='string');const chapterProof=verifyProviderRuntimeExport(exported.root,chapterSource);if(chapterProof)chapterCompatibility.push(...await checkPublishedChapters(browser,name,origin,chapterProof,report));
    for(const selected of [...nativeSamples,...inlineSamples.filter(item=>!nativeSamples.some(native=>native.name===item.name&&native.url===item.url&&native.route===item.route)).map(item=>({...item,transport:'inline' as const}))]){const evidence={engine:name,...await checkNativeDownload(browser,name,origin,selected,exported.root)};if(nativeSamples.some(item=>item.name===selected.name&&item.url===selected.url&&item.route===selected.route))nativeDownloads.push(evidence);if(inlineSamples.some(item=>item.name===selected.name&&item.url===selected.url&&item.route===selected.route)){inlineDownloads.push(evidence);if(selected.name==='manifest.yaml')inlineManifestDownloads.push(evidence);}}
    for(const [viewport,size] of [['desktop',{width:1440,height:1000}],['mobile',{width:390,height:844}]] as const){
    // Each case checks a cold document and original-file response, including bilingual routes sharing the same source URLs.
    for(const route of exported.routes){const context=await browser.newContext({viewport:size,locale:'zh-CN'});const page=await context.newPage();const evidence:BrowserEvidence={engine:name,engineVersion:browser.version(),viewport,route,assertions:[],errors:[],ignoredPrefetchAborts:[],requestFailures:[],prefetchUrls:[],screenshot:`${name}-${viewport}-${route.locale}-${route.kind}${targeted.some(target=>target.path===route.path)?'-'+hash(route.path).slice(0,12):''}.png`};results.push(evidence);
     const consoleErrors:{text:string;url:string}[]=[],{requestFailures:failedRequests,prefetchUrls}=evidence;let errorsAlreadyChecked=false;
     const trace=observeSiteRequests(page,{engine:name,viewport},failedRequests,prefetchUrls);
     page.on('pageerror',error=>evidence.errors.push('pageerror: '+error.message));page.on('console',event=>{if(event.type()==='error')consoleErrors.push({text:event.text(),url:event.location().url});});
     page.on('response',response=>{if(response.status()>=400)evidence.errors.push(`HTTP ${response.status()}: ${response.url()}`);});
     try {await checkPage(page,origin,route,viewport,evidence,exported);evidence.screenshots=await captureSiteEvidence(page,report,evidence.screenshot);if(route.kind==='home'){trace.setPhase('home-guide-navigation');const guide=gettingStartedGuide(route.locale==='default'?'zh':route.locale);await page.locator('.pcr-hero-actions a[href="'+guide.url+'"]').click();await page.locator('#getting-started-content').waitFor();assert.equal(new URL(page.url()).pathname,guide.url);evidence.assertions.push('home entry navigates to corresponding documentation language');}if(route.kind==='guide')await checkGuideCounterpart(page,origin,route,evidence,trace.setPhase);if(route.kind==='pcr'||route.kind==='guide'){trace.setPhase('search');const isTargeted=targeted.some(target=>target.path===route.path);if(isTargeted&&viewport==='desktop'){const anchor=page.locator('#nd-toc a[href^="#"]').filter({visible:true}).first();assert.ok(await anchor.count(),'Requested PCR must expose a visible TOC');{const fragment=await anchor.getAttribute('href');await anchor.click();assert.equal(decodeURIComponent(new URL(page.url()).hash),decodeURIComponent(fragment??''));evidence.assertions.push('requested PCR TOC link navigation');}}await checkSearch(page,route,evidence,isTargeted);}trace.setPhase('request-error-check');errorsAlreadyChecked=true;assertSiteBrowserErrors(evidence,consoleErrors);}
     catch(error){recordSiteBrowserFailure(evidence,error,consoleErrors,errorsAlreadyChecked);try{await captureSiteSearchFailure(page,evidence);}catch{evidence.diagnosticError='Search failure metadata unavailable.';}try{writeFileSync(path.join(report,evidence.screenshot+'.html'),await page.content());}catch(diagnostic){evidence.diagnosticError=message(diagnostic);}}
     finally {try{if(!existsSync(path.join(report,evidence.screenshot)))evidence.screenshots=await captureSiteEvidence(page,report,evidence.screenshot);}catch(diagnostic){evidence.diagnosticError=message(diagnostic);if(!evidence.failure)throw diagnostic;}finally{trace.stop();await context.close();if(evidence.failure)recordSiteBrowserFailure(evidence,evidence.failure,consoleErrors,true);}}
    }
    const documentPath=exported.routes.find(route=>route.kind==='pcr'&&route.locale==='en')?.path;
    assert.ok(documentPath,'Language qualification requires an English PCR document');
    const evidence:LanguagePreferenceEvidence={engine:name,viewport,checks:[],ignoredPrefetchAborts:[],requestFailures:[],prefetchUrls:[]};languagePreferences.push(evidence);
    await checkLanguagePreferences(browser,origin,size,documentPath,languageCodes,evidence);
   }}finally{await browser.close();}
  }
  if(boundProvider)assertPublishedCompatibilityCoverage(boundProvider,selectedEngines,chapterCompatibility);
 },rawBlobStore);const after=inspectSiteExport(exported.root);assert.equal(after.treeSha256,exported.treeSha256,'Export changed during browser qualification');receipt.export.unchangedAfterCheck=true;assert.equal(nativeDownloads.length,selectedEngines.length*nativeSamples.length,'Selected engines must verify every selected native download');assert.ok(results.every(result=>!result.failure),`${results.filter(result=>result.failure).length} browser case(s) failed: ${results.find(result=>result.failure)?.failure}`);receipt.status='passed';return receipt;
 }catch(error){receipt.status='failed';receipt.failure=message(error);throw error;}finally{receipt.completedAt=new Date().toISOString();writeFileSync(path.join(report,'report.json'),JSON.stringify(receipt,null,2)+'\n');}
}
export async function siteBrowserMain(args:readonly string[]){const options=parseSiteBrowserArguments(args);if(options==='help'){process.stdout.write('Usage: node scripts/engineering/site-browser.ts --root <existing export> --report <new evidence directory> [--source-root <same-source checkout>] [--pcr-paths <domain/subdomain/slug,...>]\n');return;}const receipt=await qualifySiteBrowser(options);process.stdout.write(JSON.stringify({status:receipt.status,sourceCommit:receipt.source.sourceCommit,report:path.join(options.report,'report.json'),cases:receipt.results.length})+'\n');}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))siteBrowserMain(process.argv.slice(2)).catch((error:unknown)=>{process.stderr.write(JSON.stringify({code:error instanceof SiteBrowserError?error.code:'SITE_BROWSER_FAILED',message:message(error)})+'\n');process.exitCode=1;});

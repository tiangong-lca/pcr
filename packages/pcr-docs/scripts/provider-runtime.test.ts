import {pathToFileURL} from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { htmlAnchors, verifyPublishedChapterAnchors, providerRuntimeSourceRoot, createProviderRuntime, parseProviderRuntime, verifyProviderRuntimeSource, verifyProviderRuntimeExport, verifyProviderRuntimeInventory, PROVIDER_RUNTIME_FILE, PROVIDER_RUNTIME_PATHS, NAVIGATION_RUNTIME_PATHS, INLINE_NAVIGATION_RUNTIME_PATHS } from './provider-runtime.ts';
import {prepareStaticRouteAliases} from './static-route-aliases.ts';
import {navigationFiles} from './navigation-tree-export.ts';
import {createHash} from 'node:crypto';
const source='a'.repeat(40);
function fixture(){const root=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'pcr-provider-proof-')));const out=path.join(root,'out');fs.mkdirSync(out);return{root,out,cleanup:()=>fs.rmSync(root,{recursive:true,force:true})};}
function write(root:string,file:string,value:string){const target=path.join(root,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,value);}
function install(root:string){for(const file of PROVIDER_RUNTIME_PATHS)write(root,file,file.endsWith('.json')?JSON.stringify({schemaVersion:1,entries:[{from:'/en/docs/pcr/a/b/c/chapters/old/',to:'/en/docs/pcr/a/b/c/',anchor:'section'}]}):'export {};\n');}
test('provider source absence is explicit, complete exact closure is required and tampering fails',()=>{const f=fixture();try{
 assert.equal(createProviderRuntime(f.root,source),undefined);install(f.root);const proof=createProviderRuntime(f.root,source)!;
 assert.equal(proof.routes.length,1);verifyProviderRuntimeSource(f.root,proof,source);
 write(f.root,'middleware.ts','// substituted\n');assert.throws(()=>verifyProviderRuntimeSource(f.root,proof,source));
 fs.unlinkSync(path.join(f.root,'middleware.ts'));assert.throws(()=>createProviderRuntime(f.root,source));
}finally{f.cleanup();}});
test('sealed compatibility proof checks source, safe routes, physical target and actual default anchors',()=>{const f=fixture();try{
 install(f.root);const proof=createProviderRuntime(f.root,source)!;write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(proof));write(f.out,'en/docs/pcr/a/b/c/index.html','<main><h2 id="section">body</h2></main>');
 assert.deepEqual(verifyProviderRuntimeExport(f.out,source,proof),proof);
 assert.throws(()=>verifyProviderRuntimeExport(f.out,'b'.repeat(40),proof));
 write(f.out,'en/docs/pcr/a/b/c/index.html','<h2 id="other">body</h2>');assert.throws(()=>verifyProviderRuntimeExport(f.out,source,proof));
 const changed=structuredClone(proof);changed.routes[0]!.to='https://example.com/';write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(changed));assert.throws(()=>verifyProviderRuntimeExport(f.out,source));
 fs.unlinkSync(path.join(f.out,PROVIDER_RUNTIME_FILE));assert.throws(()=>verifyProviderRuntimeExport(f.out,source,proof));
}finally{f.cleanup();}});

test('identity restoration permits only source-bound same-language roots and preserves root and chapter anchors',()=>{const f=fixture();try{
 install(f.root);const from='/en/docs/pcr/a/b/redundant/',to='/en/docs/pcr/a/b/original/';
 const entries=[{from,to,anchor:'scope'},{from:from+'chapters/old/',to,anchor:'section'}];
 write(f.root,PROVIDER_RUNTIME_PATHS[2],JSON.stringify({schemaVersion:2,entries,identityMoves:[{from,to}]}));
 const proof=createProviderRuntime(f.root,source)!;assert.equal(proof.schemaVersion,2);verifyProviderRuntimeSource(f.root,proof,source);
 write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(proof));write(f.out,to.slice(1)+'index.html','<main><h2 id="scope">Scope</h2><h2 id="section">Retained</h2></main>');
 assert.deepEqual(verifyProviderRuntimeExport(f.out,source,proof),proof);
 write(f.root,'packages/pcr-docs/compatibility/published-chapter-anchors.json',JSON.stringify({schemaVersion:1,baseline:'fixture',requirements:entries.map(row=>({from:row.from,anchors:['scope','section']}))}));
 verifyPublishedChapterAnchors(f.root,f.out,proof);
 write(f.out,to.slice(1)+'index.html','<h2 id="scope">Missing section</h2>');assert.throws(()=>verifyPublishedChapterAnchors(f.root,f.out,proof),/Published chapter anchor missing/);
 for(const mutate of [
  (p:typeof proof)=>{p.routes[0]!.to='/en/docs/pcr/a/b/unrelated/';},
  (p:typeof proof)=>{p.identityMoves![0]!.to='/zh/docs/pcr/a/b/original/';},
  (p:typeof proof)=>{p.identityMoves![0]!.to=p.identityMoves![0]!.from;},
  (p:typeof proof)=>{p.identityMoves=[];},
  (p:typeof proof)=>{p.routes.shift();},
  (p:typeof proof)=>{p.identityMoves!.push({...p.identityMoves![0]!});},
  (p:typeof proof)=>{p.identityMoves!.push({from:to,to:from});},
  (p:typeof proof)=>{p.identityMoves![0]!.from='/en/docs/pcr/a/b/%2e%2e/';},
  (p:typeof proof)=>{p.routes[1]!.to=to+'chapters/extra/nested/';},
 ]){const changed=structuredClone(proof);mutate(changed);assert.throws(()=>parseProviderRuntime(changed,source));}
 const legacy=structuredClone(proof);legacy.schemaVersion=1;delete legacy.identityMoves;assert.throws(()=>parseProviderRuntime(legacy,source),/explicit identity move/);
}finally{f.cleanup();}});

test('published anchor verification cannot mistake a data-id attribute for a real HTML id',()=>{const f=fixture();try{
 install(f.root);const proof=createProviderRuntime(f.root,source)!;write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(proof));write(f.out,'en/docs/pcr/a/b/c/index.html','<main><h2 data-id="section">wrong anchor</h2></main>');
 assert.throws(()=>verifyProviderRuntimeExport(f.out,source,proof));
}finally{f.cleanup();}});

test('generated anchor scanner counts real first id attributes and decodes emitted references exactly once',()=>{
 const html='<!DOCTYPE html><html><head><title>Title</title></head><body><main id="main"><h2 title="a > b" ID="section" id="ignored">Body</h2><span id=unquoted></span><p id="pcr-中文😀&amp;&quot;&apos;&lt;&gt;&#65;&#x1F600;&#X10FFFF;">Text</p><a id="&amp;#65;">Literal</a><template id="template-owner"><h2 id="inert"></h2></template></main></body></html>';
 assert.deepEqual([...htmlAnchors(html)],['main','section','unquoted','pcr-中文😀&"\'<>A😀'+String.fromCodePoint(0x10ffff),'&#65;','template-owner']);
});

const apparentAnchors=[
 `<h2 title=" id='section'">Body</h2>`,
 `<h2 title=' id="section"'>Body</h2>`,
 '<h2 data-id="section" aria-label="id=section">Body</h2>',
 '<!-- <h2 id="section">Comment</h2> -->',
 '<script>self.__next_f.push([1,\'<h2 id="section">Serialized body</h2>\']);</script>',
 '<style>.example::after { content: \'<h2 id="section">\'; }</style>',
 '<title><h2 id="section">Title text</title>',
 '<textarea><h2 id="section">Textarea text</textarea>',
 '<noscript><h2 id="section">Scripting-dependent body</h2></noscript>',
 '<template><h2 id="section">Inert</h2><template><h3 id="nested"></h3></template></template>',
 '<template><script>"</template><h2 id=section>"</script></template>',
 '<svg><foreignObject><h2 id="section">Foreign content excluded</h2></foreignObject></svg>',
 '<h2 id="first" ID="section">Duplicate attribute</h2>',
];
for(const [index,html] of apparentAnchors.entries())test('apparent anchor '+index+' cannot satisfy export or published-source ledger verification',()=>{const f=fixture();try{
 assert(!htmlAnchors(html).has('section'));
 install(f.root);const proof=createProviderRuntime(f.root,source)!;write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(proof));write(f.out,'en/docs/pcr/a/b/c/index.html',html);
 assert.throws(()=>verifyProviderRuntimeExport(f.out,source,proof),/Published default chapter anchor missing/);
 write(f.root,'packages/pcr-docs/compatibility/published-chapter-anchors.json',JSON.stringify({schemaVersion:1,baseline:'fixture',requirements:[{from:proof.routes[0]!.from,anchors:['section']}]}));
 assert.throws(()=>verifyPublishedChapterAnchors(f.root,f.out,proof),/Published chapter anchor missing/);
}finally{f.cleanup();}});

test('realistic Next serialized payloads and SVG icons cannot create or hide ordinary chapter anchors',()=>{
 const payload=JSON.stringify([1,'1:["$","h2",null,{"id":"serialized-only","children":"Chapter"}]\n2:<h2 id="also-serialized">Text</h2>']).replaceAll('<','\\u003c');
 const html='<!DOCTYPE html><html><head><style>.icon{content:"<h2 id=css-only>"}</style></head><body><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M 1 1"/><title>Icon</title></svg><h2 id="section">Real chapter</h2><script>self.__next_f.push('+payload+')</script><h3 id="after-script">More</h3></body></html>';
 assert.deepEqual([...htmlAnchors(html)],['section','after-script']);
 assert.deepEqual([...htmlAnchors('<script>"</script-not-a-tag><h2 id=not-real>"</script><h2 id="real"></h2>')],['real']);
 assert.deepEqual([...htmlAnchors('<p>İ source text</p><H2 ID="pcr-İ">Real</H2><SCRIPT>"İ <h2 id=not-real>"</SCRIPT><h3 id="after"></h3>')],['pcr-İ','after']);
});

test('unsupported malformed markup and ambiguous numeric references fail closed',()=>{
 for(const html of ['<h2 id="section>','<h2 id="section"','<!-- <h2 id="section">','<h2 id="section"></h3>','<h2 id="section"id="other"></h2>','<h2 id="section"></h2><script>unterminated','<script><!--<script></script><h2 id="section"></h2></script>','<table><td id="section"></td></table>','<select><h2 id="section"></h2></select>','<body><head id="section"></head></body>','<![CDATA[<h2 id="section">]]>'])assert.throws(()=>htmlAnchors(html),/generated|Generated|Unsupported|Unterminated|Unbalanced|Unclosed|Malformed|Missing/u,html);
 for(const entity of ['&#0;','&#xD800;','&#1114112;','&#x80;','&#13;','&#x;','&#12oops;','&#65','&copy;','&AMP','&madeup;'])assert.throws(()=>htmlAnchors('<h2 id="'+entity+'"></h2>'),/anchor character reference/,entity);
 assert.throws(()=>htmlAnchors('<div>'.repeat(1001)+'</div>'.repeat(1001)),/nesting exceeds/);
 assert.throws(()=>htmlAnchors('x'.repeat(25_000_000)),/Invalid generated anchor HTML/);
});

test('declarative shadow templates cannot provide an ordinary document anchor',()=>{const f=fixture();try{
 install(f.root);const proof=createProviderRuntime(f.root,source)!;write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(proof));
 write(f.root,'packages/pcr-docs/compatibility/published-chapter-anchors.json',JSON.stringify({schemaVersion:1,baseline:'fixture',requirements:[{from:proof.routes[0]!.from,anchors:['section']}]}));
 for(const attribute of ['shadowrootmode="open"','shadowrootmode="closed"','SHADOWROOTMODE="OPEN"','shadowrootmode="unsupported"']){
  const html='<div><template '+attribute+' id="section"><h2 id="shadow-content">Shadow</h2></template></div>';
  assert.throws(()=>htmlAnchors(html),/Unsupported generated declarative shadow root/);
  write(f.out,'en/docs/pcr/a/b/c/index.html',html);
  assert.throws(()=>verifyProviderRuntimeExport(f.out,source,proof),/Unsupported generated declarative shadow root/);
  assert.throws(()=>verifyPublishedChapterAnchors(f.root,f.out,proof),/Unsupported generated declarative shadow root/);
 }
}finally{f.cleanup();}});

test('source lookup handles emitted paths and stops at the nearest checkout boundary',()=>{const f=fixture();try{
 write(f.root,'.git','gitdir: fixture-marker\n');const emitted='dist/test-engineering/scripts/engineering/space name.js';write(f.root,emitted,'export {};\n');
 assert.equal(providerRuntimeSourceRoot(pathToFileURL(path.join(f.root,emitted))),f.root);
 const nested=path.join(f.root,'nested');write(nested,'.git','gitdir: nested-fixture\n');write(nested,emitted,'export {};\n');assert.equal(providerRuntimeSourceRoot(pathToFileURL(path.join(nested,emitted))),nested);
 fs.unlinkSync(path.join(f.root,'.git'));assert.throws(()=>providerRuntimeSourceRoot(pathToFileURL(path.join(f.root,emitted))),/Cannot locate authored provider source repository/);
}finally{f.cleanup();}});

test('combined identity and navigation profile binds both capabilities with version three',()=>{const f=fixture();try{
 install(f.root);const from='/en/docs/pcr/a/b/redundant/',to='/en/docs/pcr/a/b/original/';
 write(f.root,PROVIDER_RUNTIME_PATHS[2],JSON.stringify({schemaVersion:2,entries:[{from,to,anchor:'scope'}],identityMoves:[{from,to}]}));
 for(const file of ['packages/pcr-docs/lib/navigation-trees.ts','packages/pcr-docs/lib/navigation-binding.d.ts'])write(f.root,file,'export {};\n');
 const proof=createProviderRuntime(f.root,source)!;assert.equal(proof.schemaVersion,3);assert.equal(proof.navigationBinding,null);assert.deepEqual(proof.identityMoves,[{from,to}]);assert.equal(proof.files.length,5);verifyProviderRuntimeSource(f.root,proof,source);
 for(const key of ['navigationBinding','identityMoves'] as const){const changed=structuredClone(proof);delete changed[key];assert.throws(()=>parseProviderRuntime(changed,source));}
 const downgraded=structuredClone(proof);downgraded.schemaVersion=2;assert.throws(()=>parseProviderRuntime(downgraded,source));
 const closure=structuredClone(proof);closure.files.pop();assert.throws(()=>parseProviderRuntime(closure,source));
}finally{f.cleanup();}});

test('v4 source and export positively bind the complete inline companion',()=>{const f=fixture();try{
 install(f.root);for(const file of [...NAVIGATION_RUNTIME_PATHS,...INLINE_NAVIGATION_RUNTIME_PATHS])write(f.root,file,'export {};\n');
 const proof=createProviderRuntime(f.root,source)!;assert.equal(proof.schemaVersion,4);assert.equal(proof.files.length,6);
 assert.equal(proof.navigationInline,null);verifyProviderRuntimeSource(f.root,proof,source);
 write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(proof));
 for(const prefix of ['','en/docs/pcr/','zh/docs/pcr/']){
  write(f.out,prefix+'index.txt','full '+prefix);write(f.out,prefix+'__next._full.txt','full '+prefix);write(f.out,prefix+'__next._tree.txt','tree '+prefix);
 }
 write(f.out,'en/docs/pcr/a/b/c/index.html','<h2 id="section">Target</h2>');
 prepareStaticRouteAliases(f.out,source);
 const qualified=verifyProviderRuntimeExport(f.out,source,proof)!;
 assert.ok(qualified.navigationInline);assert.ok(qualified.navigationBinding);
 const files=navigationFiles(f.out).map(file=>({...file,sha256:createHash('sha256').update(fs.readFileSync(path.join(f.out,file.path))).digest('hex')}));
 verifyProviderRuntimeInventory(qualified,source,files);
 assert.throws(()=>verifyProviderRuntimeInventory(qualified,source,files.filter(file=>file.path!==qualified.navigationInline!.path)),/inline/i);
 const missing=structuredClone(qualified);delete missing.navigationInline;assert.throws(()=>parseProviderRuntime(missing,source));
 const old=structuredClone(qualified);old.schemaVersion=2;delete old.navigationInline;old.files.pop();
 write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(old));assert.throws(()=>verifyProviderRuntimeExport(f.out,source),/Undeclared inline/);
 write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(qualified));
 const data=path.join(f.out,qualified.navigationInline.path),original=fs.readFileSync(data);
 const pretty=Buffer.from(JSON.stringify(JSON.parse(original.toString()),null,2)+'\n');
 const formatted=structuredClone(qualified);formatted.navigationInline!.bytes=pretty.length;formatted.navigationInline!.sha256='sha256:'+createHash('sha256').update(pretty).digest('hex');
 fs.writeFileSync(data,pretty);write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(formatted));
 assert.throws(()=>verifyProviderRuntimeExport(f.out,source),/Noncanonical inline/);
 write(f.out,PROVIDER_RUNTIME_FILE,JSON.stringify(qualified));fs.writeFileSync(data,Buffer.concat([original,Buffer.from(' ')]));
 assert.throws(()=>verifyProviderRuntimeExport(f.out,source));fs.writeFileSync(data,original);
 fs.unlinkSync(data);assert.throws(()=>verifyProviderRuntimeExport(f.out,source));
}finally{f.cleanup();}});

test('combined identity inventory remains bounded and cannot omit a retained root route',()=>{const f=fixture();try{
 install(f.root);
 const identityMoves=Array.from({length:460},(_,index)=>({from:'/en/docs/pcr/a/b/old-'+String(index).padStart(3,'0')+'/',to:'/en/docs/pcr/a/b/current-'+String(index).padStart(3,'0')+'/'}));
 write(f.root,PROVIDER_RUNTIME_PATHS[2],JSON.stringify({schemaVersion:2,entries:identityMoves.map(move=>({...move,anchor:'scope'})),identityMoves}));
 const proof=createProviderRuntime(f.root,source)!;assert.equal(proof.identityMoves?.length,460);verifyProviderRuntimeSource(f.root,proof,source);
 const missing=structuredClone(proof);missing.routes.pop();assert.throws(()=>parseProviderRuntime(missing,source),/lacks its exact root route/);
 const excessive=structuredClone(proof);excessive.identityMoves=Array.from({length:601},(_,index)=>({from:'/en/docs/pcr/a/b/old-'+String(index).padStart(3,'0')+'/',to:'/en/docs/pcr/a/b/current-'+String(index).padStart(3,'0')+'/'}));
 excessive.routes=excessive.identityMoves.map(move=>({...move,anchor:'scope'}));assert.throws(()=>parseProviderRuntime(excessive,source),/Invalid identity move count/);
}finally{f.cleanup();}});

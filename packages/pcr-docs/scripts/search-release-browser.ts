/** Hold the real built page open while a synthetic search release removes old shards. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'node:http';
import {chromium,firefox,webkit} from 'playwright';
import {planDemandSearch} from './search-demand-build.ts';
import {encodeSearchEntries} from '../lib/search-wire.ts';
import {sha256} from './markdown.ts';
const root=path.resolve(process.argv[2]??'packages/pcr-docs/out');
const report=path.resolve(process.argv[3]??'.reports/search-release-browser.json');
function release(source:string){
 const records=[{id:'0',type:'page',url:'/en/',content:'Releaseprobe '+source,description:'Complete release '+source}];
 const layout=planDemandSearch([JSON.stringify({...encodeSearchEntries({'1.reg':[0],'1.map':[['releaseprobe',[[0]]]]},4),records})],source.repeat(40),'en-US');
 return new Map<string,Buffer>([
  ['/generated/search/en-US/manifest.json',Buffer.from(layout.manifestText)],
  ['/generated/search-roots.mjs',Buffer.from('export default '+JSON.stringify({'en-US':{sourceCommit:source.repeat(40),sha256:sha256(layout.manifestText),bytes:Buffer.byteLength(layout.manifestText)}})+';\n')],
  ...layout.files.map(file=>[file.descriptor.url,file.payload] as [string,Buffer]),
 ]);
}
const a=release('a'),b=release('b');let current=a,removed=0;
const server=createServer((request,response)=>{
 const url=new URL(request.url??'/','http://localhost').pathname;
 response.setHeader('cache-control','no-store');
 response.setHeader('content-type',/\.m?js$/u.test(url)?'text/javascript':url.endsWith('.css')?'text/css':url.endsWith('.json')?'application/json':url.endsWith('.svg')?'image/svg+xml':'application/octet-stream');
 const fixture=current.get(url);if(fixture){response.end(fixture);return;}
 if(url.startsWith('/generated/search/')){removed++;response.writeHead(404);response.end();return;}
 const file=path.resolve(root,'.'+url+(url.endsWith('/')?'index.html':''));
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){response.writeHead(404);response.end();return;}
 if(file.endsWith('.html'))response.setHeader('content-type','text/html');
 response.end(fs.readFileSync(file));
});
await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));
const address=server.address();assert.ok(address&&typeof address==='object');
const origin=`http://127.0.0.1:${address.port}`,results:unknown[]=[];
try{
 for(const [engine,type]of Object.entries({chromium,firefox,webkit})){
  current=a;removed=0;const browser=await type.launch();
  try{
   const page=await browser.newPage();let workers=0,navigations=0;
   page.on('worker',()=>workers++);page.on('framenavigated',frame=>{if(frame===page.mainFrame())navigations++;});
   await page.goto(origin+'/en/');
   await page.locator('button[data-search]:visible, button[data-search-full]:visible').first().click();
   const dialog=page.locator('[data-pcr-search]'),input=dialog.getByRole('combobox');
   await input.fill('missingreleaseprobe');
   await page.waitForFunction(()=>document.querySelector('[data-pcr-search]')?.textContent?.includes('No PCR matches'));
   assert.equal(workers,1);
   const navigationsBefore=navigations;
   const documentMarker=await page.evaluate(()=>{const value=crypto.randomUUID();document.documentElement.dataset.searchReleaseAudit=value;return value;});
   current=b;
   await input.fill('releaseprobe');
   await page.waitForFunction(()=>document.querySelector('[data-pcr-search] [role="option"]')?.textContent?.includes('Releaseprobe b'));
   assert.equal(workers,2);assert.equal(navigations,navigationsBefore,'Recovery must not navigate or reload the open page');
   assert.equal(await page.evaluate(()=>document.documentElement.dataset.searchReleaseAudit),documentMarker,'Recovery must preserve the same live document');assert.ok(removed>0,'Old immutable shards must actually be unavailable');
   assert.equal(await dialog.locator('.pcr-search-error').count(),0);
   results.push({engine,version:browser.version(),workers,navigationsBefore,navigationsAfter:navigations,sameDocument:true,removedShardRequests:removed,result:await dialog.getByRole('option').innerText()});
  }finally{await browser.close();}
 }
 fs.mkdirSync(path.dirname(report),{recursive:true});
 fs.writeFileSync(report,JSON.stringify({schema:1,source:JSON.parse(fs.readFileSync(path.join(root,'generated/version.json'),'utf8')) as unknown,scenario:'Built page remains open across synthetic A-to-B search release; old shards return 404',results},null,2)+'\n');
 console.log(`Verified open-page release recovery in ${results.length} browsers: ${report}`);
}finally{server.closeAllConnections();await new Promise<void>(resolve=>server.close(()=>resolve()));}

/** Browser Worker API adapter; execute the actual emitted module in a fresh realm. */
import {parentPort, workerData} from 'node:worker_threads';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const {root, origin, fastDeadline} = workerData as {root:string;origin:string;fastDeadline:boolean};
const port=parentPort!;
const scope:{onmessage?: (event:{data:unknown})=>Promise<void>;postMessage(data:unknown):void}={postMessage:data=>port.postMessage(data)};
Reflect.set(globalThis,'self',scope);
const fetchNative=globalThis.fetch;
globalThis.fetch=(input,options)=>fetchNative(new URL(String(input),origin),options);
if(fastDeadline){
 const timeout=AbortSignal.timeout.bind(AbortSignal);
 AbortSignal.timeout=(milliseconds:number)=>{if(milliseconds!==15_000)throw Error('Unexpected search deadline');return timeout(1_000);};
}
await import(pathToFileURL(path.join(root,'search-worker.mjs')).href);
port.on('message',(data:unknown)=>{void scope.onmessage?.({data});});

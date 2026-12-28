// Run from horology-lab with the local server on port 8736 and playwright-core installed.
import {chromium} from 'playwright-core'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage()
  await page.route('**/test-data',route=>route.fulfill({body:readFileSync(process.argv[2])}))
  await page.goto('http://127.0.0.1:8736/')
  const stats=await page.evaluate(async()=>{
    const {Recorder}=await import('./web/recorder.js')
    const data=new Uint8Array(await (await fetch('./test-data')).arrayBuffer())
    const r=new Recorder()
    const start=performance.now()
    const size=1024*1024
    const jobs=[]
    let maximum=0
    for(let i=0;i<data.length;i+=size){
      if(r.bytes>=24*size)await Promise.all(jobs)
      jobs.push(r.request('block','frame'+i,{bytes:data.slice(i,i+size)}))
      maximum=Math.max(maximum,r.bytes)
    }
    const written=(await Promise.all(jobs)).reduce((a,b)=>a+b,0)
    const duration=performance.now()-start
    let rejected=false
    try{await r.request('block','over',{bytes:new Uint8Array(32*size+1)})}catch{rejected=true}
    await r.request('block','protected',{bytes:new Uint8Array([12])})
    const interrupted=r.request('block','protected',{bytes:new Uint8Array([13])}).catch(()=>null)
    r.close()
    await interrupted
    const reader=new Recorder()
    const generation=await reader.request('read','protected')
    for(let i=0;i<data.length;i+=size){
      const bytes=await reader.request('read','frame'+i)
      if(bytes.length!==Math.min(size,data.length-i)||!bytes.every((v,j)=>data[i+j]===v))throw Error('record mismatch')
    }
    reader.close()
    return {written,duration,maximum,rejected,committed:generation[0],bytes:data.length}
  })
  assert.equal(stats.written,stats.bytes)
  assert.ok(stats.rejected && [12,13].includes(stats.committed))
  console.log(JSON.stringify(stats))
}finally{await browser.close()}

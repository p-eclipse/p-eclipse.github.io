import {zipSync,unzipSync,strToU8,strFromU8} from 'fflate'
import {create} from '../dynamics/clock.mjs'
export function download(name,bytes){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([bytes]))
  link.download=name;link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1500)
}
export function validate(d){
  if(!Array.isArray(d.history)||!Array.isArray(d.samples)||d.history.length>500||d.samples.length>300||
    !d.samples.every(Number.isFinite)||typeof d.support!=='boolean')throw Error('기록 형식')
  const {p,s}=d.clock
  create(p)
  if(p.dt!==.001||p.tol!==undefined||p.inertias.some(x=>x<1e-7)||p.Q<100||p.bob<.9||p.bob>1.1||p.mass>2)throw Error('설계 입력')
  for(const z of [s,...d.history]){
    if(![z.a,z.v,z.x,z.w,z.t,z.step,z.loss,z.beats,z.work,z.peak,z.lift??0].every(Number.isFinite)||
      !['lock','push','drop','chase'].includes(z.mode)||![1,-1].includes(z.side)||typeof z.stop!=='string'||
      z.t<0||z.t>1e6||Math.abs(z.a)>.07||Math.abs(z.v)>1||Math.abs(z.w)>100||z.x<0||
      (z.lift??0)<0||(z.lift??0)>z.x*.0098/480+1e-9)throw Error('물리 상태')
    if(z.minimum===null)z.minimum=Infinity
  }
  d.actions??=[]
  if(!Array.isArray(d.actions))throw Error('입력 이력')
  return d
}
export function encode(data){
  const json=strToU8(JSON.stringify(data))
  if(json.length>16000000)throw Error('저장 크기 초과')
  return zipSync({'project.json':json},{level:0})
}
export function decode(bytes){
  if(bytes.length>16001000)throw Error('크기 초과')
  let count=0
  const entries=unzipSync(bytes,{filter:f=>{
    if(++count!==1||f.name!=='project.json'||f.originalSize>16000000)throw Error('압축 항목')
    return true
  }})
  const data=JSON.parse(strFromU8(entries['project.json']))
  if(data.version==='M1.1')return {active:validate(data),branches:[]}
  if(data.version!=='M1.2'||!Array.isArray(data.branches))throw Error('버전')
  validate(data.active)
  data.branches.forEach(validate)
  return data
}
// IndexedDB transaction completion is the only successful write acknowledgement.
export async function archive(key,bytes){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('HL-G01',1)
    request.onupgradeneeded=()=>request.result.createObjectStore('runs')
    request.onerror=()=>reject(request.error)
    request.onsuccess=()=>{
      const db=request.result
      const tx=db.transaction('runs',bytes?'readwrite':'readonly')
      const store=tx.objectStore('runs')
      const op=bytes?store.put(bytes,key):store.get(key)
      tx.oncomplete=()=>{db.close();resolve(op.result)}
      tx.onabort=()=>{db.close();reject(tx.error)}
    }
  })
}

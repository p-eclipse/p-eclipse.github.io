import {zipSync,unzipSync,strToU8,strFromU8} from 'fflate'
import {design} from '../cad/design.mjs'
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
// ZIP central directory CRCs protect each independent experiment.
function crc(bytes){
  let n=-1
  for(const byte of bytes){
    n^=byte
    for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0)
  }
  return (n^-1)>>>0
}
export function encode(data){
  const files={}
  if(data.version==='M1.2'){
    files['project.json']=strToU8(JSON.stringify({version:'M1.4',count:data.branches.length}))
    files['assembly.json']=strToU8(JSON.stringify(data.design??design))
    files['motion.json']=strToU8(JSON.stringify(data.motion??null))
    files['active.json']=strToU8(JSON.stringify(data.active))
    data.branches.forEach((b,i)=>files['branch-'+i+'.json']=strToU8(JSON.stringify(b)))
  }else files['project.json']=strToU8(JSON.stringify(data))
  const bytes=zipSync(files,{level:0})
  if(bytes.length>16001000||Object.keys(files).length>1024)throw Error('저장 크기 초과')
  return bytes
}
export function decode(bytes){
  if(bytes.length>16001000||bytes.length<22)throw Error('크기 초과')
  const header=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  const end=bytes.length-22
  if(header.getUint32(end,true)!==0x06054b50)throw Error('ZIP 형식')
  let cursor=header.getUint32(end+16,true),total=0
  const sums=new Map()
  for(let i=0;i<header.getUint16(end+10,true);i++){
    if(i>=1024||header.getUint32(cursor,true)!==0x02014b50)throw Error('ZIP 색인')
    const n=header.getUint16(cursor+28,true)
    const name=strFromU8(bytes.subarray(cursor+46,cursor+46+n))
    total+=header.getUint32(cursor+24,true)
    if(total>16000000||sums.has(name)||!/^(project|active|assembly|motion|branch-[0-9]+)\.json$/.test(name))throw Error('압축 항목')
    sums.set(name,header.getUint32(cursor+16,true))
    cursor+=46+n+header.getUint16(cursor+30,true)+header.getUint16(cursor+32,true)
  }
  if(cursor!==end)throw Error('ZIP 길이')
  const entries=unzipSync(bytes)
  function read(name){
    if(!entries[name]||crc(entries[name])!==sums.get(name))throw Error('손상된 기록 '+name)
    return JSON.parse(strFromU8(entries[name]))
  }
  const data=read('project.json')
  if(data.version==='M1.1')return {active:validate(data),branches:[]}
  if(['M1.3','M1.4'].includes(data.version)){
    const bundled=data.version==='M1.4'
    const asset=bundled?read('assembly.json'):design
    const motion=bundled?read('motion.json'):null
    if(asset.revision!==design.revision||asset.units!=='mm'||!Array.isArray(asset.parts)||
      asset.parts.length!==design.parts.length||asset.parts.some((p,i)=>p.id!==design.parts[i].id||
      !Array.isArray(p.outline)||!Number.isFinite(p.I)||p.I<=0))throw Error('조립체 형식')
    if(data.count!==sums.size-(bundled?4:2))throw Error('분기 수')
    const active=validate(read('active.json')),branches=[],damaged=[]
    for(let i=0;i<data.count;i++){
      try{branches.push(validate(read('branch-'+i+'.json')))}
      catch{damaged.push(i+1)}
    }
    return {active,branches,damaged,design:asset,motion}
  }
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
      const op=store.get(key)
      if(bytes)op.onsuccess=()=>{
        if(op.result)store.put(op.result,key+'.previous')
        store.put(bytes,key)
      }
      tx.oncomplete=()=>{db.close();resolve(op.result)}
      tx.onabort=()=>{db.close();reject(tx.error)}
    }
  })
}

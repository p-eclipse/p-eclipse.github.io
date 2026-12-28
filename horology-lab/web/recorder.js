export class Recorder {
  constructor(){
    this.worker=new Worker('./record-worker.js')
    this.pending=new Map()
    this.bytes=0
    this.serial=0
    this.worker.onmessage=({data})=>{
      const job=this.pending.get(data.id)
      if(!job)return
      this.bytes-=job.size
      this.pending.delete(data.id)
      if(data.error)job.reject(Error(data.error))
      else job.resolve(data.result)
    }
    this.worker.onerror=()=>this.close()
  }
  request(op,key,payload={}){
    if(this.closed)throw Error('기록 중단')
    const size=payload.bytes?.byteLength??0
    if(this.bytes+size>32*1024**2)throw Error('기록 대기열 가득 참')
    const id=++this.serial
    return new Promise((resolve,reject)=>{
      this.pending.set(id,{resolve,reject,size})
      this.bytes+=size
      this.worker.postMessage({id,op,key,...payload},size?[payload.bytes.buffer]:[])
    })
  }
  close(){
    this.closed=true
    this.worker.terminate()
    for(const job of this.pending.values())job.reject(Error('기록 중단'))
    this.pending.clear()
    this.bytes=0
  }
}

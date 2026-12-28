import {archive,decode,encode} from './archive.js'

// One producer per tab. All acknowledgements refer to committed transactions.
let queue=Promise.resolve()
self.onmessage=({data})=>{
  queue=queue.then(async()=>{
    const {id,key,op}=data
    try{
      if(op==='restore'){
        let result
        try{result=decode(await archive(key))}
        catch{result=decode(await archive(key+'.previous'));result.previous=true}
        postMessage({id,result})
      }else if(op==='autosave'){
        const bytes=encode(data.project)
        await archive(key,bytes)
        postMessage({id,result:bytes.length})
      }else if(op==='block'){
        await archive(key,data.bytes)
        postMessage({id,result:data.bytes.byteLength})
      }else if(op==='read'){
        const result=await archive(key)
        postMessage({id,result},[result.buffer])
      }else throw Error('저장 명령 오류')
    }catch(e){postMessage({id,error:e.message})}
  })
}

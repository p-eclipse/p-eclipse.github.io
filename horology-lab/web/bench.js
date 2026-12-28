import {movement,stepMovement} from '../dynamics/movement.mjs'
import {rad} from '../dynamics/train.mjs'

self.onmessage=({data})=>{
  const model=movement(data)
  let next=0
  try{
    for(let i=0;i<12000&&!model.stop;i++){
      stepMovement(model,.001)
      if(i===next||i===11999||model.stop){
        const [drum,second,third,x,fall,anchor,a]=model.a.q
        postMessage({t:model.t,axes:[drum,second,third,x],fall,x,anchor,a,beats:model.beats,
          stop:model.stop,mode:model.mode,margin:model.minMargin/rad})
        next+=20
      }
    }
    postMessage({done:true})
  }catch(e){postMessage({error:e.message})}
}

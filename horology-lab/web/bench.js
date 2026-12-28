import {movement,stepMovement} from '../dynamics/movement.mjs'
import {rad} from '../dynamics/train.mjs'

self.onmessage=({data})=>{
  const model=movement(data)
  let next=0
  try{
    for(let i=0;i<47700&&!model.stop;i++){
      stepMovement(model,i<100?.001:.00025)
      if(i===next||i===47699||model.stop){
        const [drum,second,third,x,fall,anchor,a]=model.a.q
        postMessage({t:model.t,axes:[drum,second,third,x],fall,x,anchor,a,beats:model.beats,
          stop:model.stop,mode:model.mode,margin:model.minMargin/rad})
        next+=i<100?20:80
      }
    }
    postMessage({done:true})
  }catch(e){postMessage({error:e.message})}
}

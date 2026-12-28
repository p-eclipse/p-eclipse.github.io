import {movement,stepMovement} from '../dynamics/movement.mjs'
import {rad} from '../dynamics/train.mjs'

self.onmessage=({data})=>{
  const model=movement(data.parameters)
  const saved=data.resume
  if(saved){
    if(!['lock','drop','impulse'].includes(saved.mode)||saved.a.q.length!==7||saved.a.v.length!==7||
       ![...saved.a.q,...saved.a.v,saved.t,saved.beats].every(Number.isFinite)){
      postMessage({error:'체크포인트 형식 오류'});return
    }
    model.a.q=saved.a.q;model.a.v=saved.a.v
    for(const key of ['t','beats','mode','lastLock','minMargin'])model[key]=saved[key]
  }
  const warmup=saved?0:100,steps=saved?48000:47700
  let next=0
  try{
    for(let i=0;i<steps&&!model.stop;i++){
      stepMovement(model,i<warmup?.001:.00025)
      if(i===next||i===steps-1||model.stop){
        const [drum,second,third,x,fall,anchor,a]=model.a.q
        postMessage({t:model.t,axes:[drum,second,third,x],fall,x,anchor,a,beats:model.beats,
          stop:model.stop,mode:model.mode,margin:model.minMargin/rad})
        next+=i<warmup?20:80
      }
    }
    postMessage({done:true,model})
  }catch(e){postMessage({error:e.message})}
}

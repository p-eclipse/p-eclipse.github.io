import {create,run,constants,energy} from '../dynamics/clock.mjs'
import {rad} from '../dynamics/train.mjs'
const clock=create(), k=constants(clock.p), initial=energy(clock.s,k)
let last=0, min=Infinity,max=0,worst=0,interval=0
function record(kind,s){
  if(kind!=='lock')return
  min=Math.min(min,s.peak);max=Math.max(max,s.peak)
  worst=Math.max(worst,Math.abs(initial-energy(s,k)-s.loss))
  if(last)interval=Math.max(interval,Math.abs(s.t-last-1))
  last=s.t
}
for(const end of [86400,691200,720000]){
  const s=run(clock,end-clock.s.t,record)
  console.log(JSON.stringify({t:s.t,beats:s.beats,heightUsed:s.x*k.travel,error:s.x/(6*rad)-s.t,
    min,max,interval,worst,relative:worst/(s.x*k.T),stop:s.stop}))
}

import assert from 'node:assert/strict'
import {rad,r,g,train,impact,pallet} from '../dynamics/train.mjs'
import {create,constants,run,energy} from '../dynamics/clock.mjs'
function close(value,target,tolerance) {
  assert.ok(Math.abs(value-target)<=tolerance,JSON.stringify({value,target,tolerance}))
}
const drum=train(.25,[1e-4],r,[-1])
close(drum.acceleration*r,1.899347633,1e-9)
close(.25*(g-drum.acceleration*r),1.977663092,1e-9)
const fixture=train(.25,[1e-4,1e-5,1e-6,1e-6])
close(fixture.acceleration,49.03748835,1e-8)
const collision=impact(2,1e-4,.02)
close(collision.after,0,1e-12)
close(collision.loss,.0002,1e-12)
close(collision.impulse,-.01,1e-12)
for(const finite of [false,true])for(const side of [1,-1]){
  const f=pallet(side,finite)
  let minSlope=Infinity, maxError=0
  for(let i=0;i<=2000;i++){
    const u=f.start+(f.end-f.start)*i/2000
    const {x,slope}=f.face(u)
    const [a,b]=f.point(x,u)
    maxError=Math.max(maxError,Math.abs((a-f.sx)*Math.cos(f.beta)+(b-f.sy)*Math.sin(f.beta)))
    minSlope=Math.min(slope,minSlope)
    const angle=(-1.5-.5*Math.cos(Math.PI*i/1000))*rad
    const [px,py]=f.point(0,angle)
    close(Math.hypot(px,py),f.lockRadius+side*f.radius,1e-10)
  }
  close(f.face(f.start).x,0,1e-12)
  close(f.face(f.end).x,5*rad,1e-12)
  assert.ok(minSlope>0 && maxError<1e-10)
  console.log({finite,side,minSlope,maxError})
}
for(const mass of [0,.1,.25,.5,1,2]){
  for(const amplitude of [1,2,3]){
    const clock=create({mass,amplitude}), k=constants(clock.p), initial=energy(clock.s,k)
    const s=run(clock,120)
    if(!mass)assert.ok(energy(s,k)-initial<1e-10)
    console.log(mass,amplitude,s.beats,s.peak,s.stop||'120 s')
  }
}
function experiment(options,beats){
  const clock=create(options), k=constants(clock.p), initial=energy(clock.s,k)
  const peaks=[], works=[], sequence=[]
  let margin=Infinity
  const s=run(clock,beats*1.1,(name,z)=>{
    sequence.push(name)
    if(name==='lock'){
      assert.equal(z.side,z.beats%2?-1:1)
      works.push(z.work)
      margin=Math.min(margin,z.margin/rad)
    }
    if(name==='peak'&&z.side===1) peaks.push(z.peak)
  },beats)
  assert.equal(s.beats,beats,s.stop)
  assert.ok(Math.min(...works)>0 && margin>0 && s.minimum>0)
  close(s.x/rad,beats*6,1e-6)
  const residual=Math.abs(initial-energy(s,k)-s.loss)/(s.x*k.T)
  assert.ok(residual<.001)
  const avg=a=>a.reduce((x,y)=>x+y,0)/a.length
  const last=avg(peaks.slice(-100)), prior=avg(peaks.slice(-200,-100))
  console.log({options,beats,margin,residual,last,prior,first:peaks[0],period:2*s.t/beats})
  return {last,prior,works,sequence:sequence.join(','),time:s.t,first:peaks[0]}
}
let previous
for(const [dt,tol] of [[.001,1e-8],[.0005,1e-8],[.00025,1e-8],[.00025,1e-9]]){
  const result=experiment({dt,tol},2000)
  if(previous){
    assert.ok(previous.sequence===result.sequence)
    const ppm=Math.abs(previous.time/result.time-1)*1e6
    const work=Math.max(...result.works.map((w,i)=>Math.abs(previous.works[i]/w-1)))
    console.log({ppm,work})
    assert.ok(ppm<10 && work<.005)
  }
  previous=result
}
const low=experiment({amplitude:2.46},6000), high=experiment({amplitude:3.01},6000)
assert.ok(low.first>2.46 && high.first<3.01)
for(const a of [low,high])close(a.last/a.prior,1,.01)
close(low.last/high.last,1,.01)
experiment({bob:1.009},2000)

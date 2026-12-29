import assert from 'node:assert/strict'
import {assembly,stepAssembly,hands,withDisplay} from '../dynamics/assembly.mjs'
import {nominal,create,run,constants} from '../dynamics/clock.mjs'
import {ratios} from '../dynamics/train.mjs'
const h=.00025
const a=assembly(nominal)
const k=constants(nominal)
stepAssembly(a,h)
for(let i=0;i<4;i++)assert.ok(Math.abs(a.v[i]/h/(ratios[i]*k.T/k.J)-1)<1e-6)
const b=assembly(nominal,.00005)
const reverse=stepAssembly(b,h,-.001)
assert.equal(b.v[2],0)
assert.equal(reverse.mesh2+reverse.reverse2,0)
let switched=false
for(let i=0;i<500;i++){
  const forces=stepAssembly(b,h,-.001)
  if(forces.mesh2>0){switched=true;break}
}
assert.ok(switched)
const floor=assembly({...nominal,height:.0001})
let slack=false
for(let i=0;i<20000;i++){
  const forces=stepAssembly(floor,h)
  assert.ok(forces.wire>=0 && floor.q[4]<=.00010000001)
  if(forces.floor>0 && forces.wire===0)slack=true
}
assert.ok(slack)
assert.deepEqual(hands(60),[-60,-1,-1/12])
for(const display of [false,true]){
  const p=display?{inertias:withDisplay(nominal.inertias)}:{}
  const clock=create(p)
  run(clock,100)
  const restored=structuredClone(clock)
  run(clock,2000,undefined,2000)
  run(restored,2000,undefined,2000)
  assert.deepEqual(clock,restored)
  assert.equal(clock.s.beats,2000)
  console.log({display,peak:clock.s.peak,time:clock.s.t})
}

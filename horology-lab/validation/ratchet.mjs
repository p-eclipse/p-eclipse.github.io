import assert from 'node:assert/strict'
import {ratchet} from '../cad/design.mjs'
import {windingCycle} from '../dynamics/ratchet.mjs'
import {create} from '../dynamics/clock.mjs'
import {wind,fall} from '../dynamics/service.mjs'
for(const mass of [.1,.25,.5,1,2]){
  const c=create({mass})
  c.s.x=480/.0098*1.48
  const start=fall(c.s)
  const cycle=windingCycle(mass)
  const action=wind(c,27)
  assert.ok(cycle.capacity>cycle.load && cycle.normal>0 && cycle.peakTorque>cycle.load)
  assert.equal(action.count,Math.floor(start/(cycle.pitch*.0098)))
  assert.ok(Math.abs(action.input-action.joules-action.friction-action.pawlLoss)<1e-11)
  assert.ok(fall(c.s)>=0 && fall(c.s)<cycle.pitch*.0098)
  assert.throws(()=>wind(c))
  console.log(JSON.stringify({mass,...cycle,...action}))
}
assert.throws(()=>windingCycle(.25,{...ratchet,preload:.01}))

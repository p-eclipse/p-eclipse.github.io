import assert from 'node:assert/strict'
import {create,run,constants,energy} from '../dynamics/clock.mjs'
import {movement,stepMovement} from '../dynamics/movement.mjs'
import {changeMass,wind,fall} from '../dynamics/service.mjs'
import {rad} from '../dynamics/train.mjs'
import {decode,encode} from '../web/archive.js'
import {zipSync} from 'fflate'

const m=movement()
for(let i=0;i<1000;i++)stepMovement(m,.001)
const copy=structuredClone(m)
for(let i=0;i<1200;i++){
  stepMovement(m,.001)
  stepMovement(copy,.001)
}
assert.deepEqual(m,copy)
const a=create()
run(a,12.438)
const b=structuredClone(a)
if(b.s.mode!=='lock')run(b,2,undefined,b.s.beats+1)
const change=changeMass(b,.5)
assert.equal(a.p.mass,.25)
assert.equal(b.p.mass,.5)
assert.ok(change.joules>0)
const snapshot=clock=>({clock,actions:[],support:true,samples:[],history:[{...clock.s}]})
const data={version:'M1.2',active:snapshot(b),branches:[snapshot(a)]}
const loaded=decode(encode(data))
assert.deepEqual(loaded.active.clock,b)
assert.deepEqual(loaded.branches[0].clock,a)
assert.throws(()=>decode(zipSync({'../extra':new Uint8Array(),'project.json':new Uint8Array()})))
assert.throws(()=>decode(encode({...data,version:'future'})))
const c=create()
run(c,800,undefined,700)
const height=fall(c.s)
const record=wind(c)
assert.equal(record.count,1)
assert.ok(fall(c.s)<height && fall(c.s)>=0)
assert.throws(()=>wind(c))
console.log({change,record})
// Compare events at equal physical boundaries under different frame schedules.
function replay(fps){
  const c=create(),events=[]
  let steps=0
  for(let frame=1;frame<=fps*12;frame++){
    const goal=Math.round(frame*100/fps)
    while(steps<goal){
      run(c,.01,(type,z)=>events.push([type,z.t,z.x,z.a,z.loss]))
      steps++
    }
  }
  return {events,c}
}
const ref=replay(30)
for(const fps of [60,144])assert.deepEqual(ref,replay(fps))
console.log('FPS',ref.events.length)
for(const side of [-1,1])for(const mass of [.1,.25,.5,1,2])for(const amplitude of [1,2,3]){
  const c=create({mass,amplitude,side})
  const s=run(c,120)
  console.log('E06',side,mass,amplitude,s.beats,s.stop||'running')
}
// Compare successive positive-going center energies using linear root interpolation.
for(const amplitude of [2.46,3.01]){
  const c=create({amplitude}), k=constants(c.p), crossings=[]
  let old={...c.s}
  while(crossings.length<101 && !c.s.stop && c.s.t<210){
    const s=run(c,.001)
    if(old.a<=0 && s.a>0){
      const v=old.v-old.a*(s.v-old.v)/(s.a-old.a)
      crossings.push(k.I*v*v/2)
    }
    old={...s}
  }
  assert.equal(crossings.length,101)
  const supply=(crossings.at(-1)-crossings[0])/100
  assert.ok(amplitude<2.7?supply>0:supply<0)
  console.log('E08',amplitude,supply,energy(c.s,k))
}

// Corruption in a single experiment leaves the other branches readable.
const two=encode({...data,branches:[snapshot(a),snapshot(a)]})
const tag=new TextEncoder().encode('branch-0.json')
const start=Buffer.from(two).indexOf(tag)
assert.ok(start>0)
two[start+tag.length+10]^=1
const recovered=decode(two)
assert.deepEqual(recovered.damaged,[1])
assert.deepEqual(recovered.branches[0].clock,a)
const broken=encode(data)
const label=Buffer.from('active.json')
broken[Buffer.from(broken).indexOf(label)+label.length+10]^=1
assert.throws(()=>decode(broken))
console.log('Isolated damaged branch, rejected damaged active state')

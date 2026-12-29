import assert from 'node:assert/strict'
import {create} from '../dynamics/clock.mjs'
import {encode,decode} from '../web/archive.js'
import {design} from '../cad/design.mjs'
import {movement,stepMovement,tuned} from '../dynamics/movement.mjs'
const m=movement(tuned)
for(let i=0;i<750;i++)stepMovement(m,.001)
const active={clock:create(),support:true,history:[],samples:[],actions:[]}
const source={version:'M1.2',active,branches:[structuredClone(active)],design,motion:m}
const output=encode(source)
const copy=decode(output)
assert.deepEqual(copy.design,JSON.parse(JSON.stringify(design)))
for(let i=0;i<150;i++){
  stepMovement(m,.001)
  stepMovement(copy.motion,.001)
}
assert.deepEqual(copy.motion.a.q,m.a.q)
assert.deepEqual(copy.motion.a.v,m.a.v)
const replaced=structuredClone(copy.design)
const bushings=replaced.parts.filter(p=>p.id.startsWith('BR-'))
bushings[0].material='steel'
const revision=decode(encode({...source,design:replaced}))
assert.equal(revision.design.parts.filter(p=>p.id.startsWith('BR-')&&p.material==='bronze').length,9)
assert.equal(design.parts.filter(p=>p.id.startsWith('BR-')&&p.material==='bronze').length,10)
console.log('asset count',design.parts.length,'bytes',output.length,'motion and bushing isolation OK')

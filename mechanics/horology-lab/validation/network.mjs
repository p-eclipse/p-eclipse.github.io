import assert from 'node:assert/strict'
import {assemble,step,sample,tau,snap} from '../dynamics/network.mjs'
function trial(p){
 const w=assemble(p)
 for(let i=0;i<1000;i++)step(w)
 return w
}
assert.equal(trial([]).groups.length,0)
const w=trial(sample())
assert.equal(w.groups.length,1)
assert.equal(w.groups[0].beats,5)
assert.deepEqual(w.nodes.map(n=>n.ratio),[1,-4.5,36,-270,2700])
const split=sample()
split[2].y=65
const cut=trial(split)
assert.equal(cut.groups.length,3)
assert.ok(cut.nodes[1].angle<0&&cut.nodes[3].angle===0)
split[2].y=0
split[2].gears[1]=0
assert.equal(trial(split).nodes[2].angle,0)
const pair=[{x:0,y:0,kind:'none',gears:[40,0,0,0]},{x:31,y:0,kind:'motor',gears:[20,0,0,0]}]
snap(pair,1)
assert.equal(trial(pair).nodes[0].angle,-tau/120)
pair[0].kind='weight'
assert.equal(trial(pair).nodes[0].angle,0)
pair[1].kind='brake'
assert.ok(trial(pair).nodes[1].angle<0)
pair[1].x=24
assert.equal(trial(pair).nodes[1].angle,0)
const loop=[[0,0],[30,0],[15,15*Math.sqrt(3)]].map(([x,y],i)=>({x,y,kind:i?'none':'weight',gears:[30,0,0,0]}))
assert.match(trial(loop).groups[0].reason,/충돌/)
console.log('graph, split, compound, reverse source, snap, conflict, collision, loop OK')

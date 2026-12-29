import assert from 'node:assert/strict'
import {trial,defaults,axes,residual,wind,launch,measured,stored} from '../dynamics/tester.mjs'
function test(changes={}){
 const s=trial({...defaults,...changes})
 assert.ok(Math.abs(residual(s))<1e-7)
 assert.ok(s.loss>=0&&s.wind>=0)
 return s
}
const base=test()
assert.equal(base.n,150)
assert.ok(Math.abs(axes(base).display-30)<1e-8)
assert.equal(test({launch:0}).n,0)
assert.equal(test({fault:'hold'}).x,0)
assert.equal(test({fault:'empty'}).x,0)
const missing=test({fault:'train'})
assert.ok(missing.b>0&&missing.x===0&&missing.delivered===0)
const free=test({fault:'fork'})
assert.ok(free.x>base.x&&free.n===0&&free.delivered===0)
assert.ok(test({Q:10}).n<30)
const heavy=test({inertia:2})
assert.equal(heavy.n,106)
assert.ok(Math.abs(measured(heavy)/measured(base)-1/Math.sqrt(2))<1e-5)
assert.ok(test({stiffness:.6}).n>base.n)
assert.ok(test({escape:20}).x<base.x)
const single=test({lever:'single'})
assert.equal(single.n,75)
assert.ok(Math.abs(single.x-base.x)<1e-9)
const empty=test({turns:0})
assert.equal(stored(empty),0)
wind(empty);launch(empty)
assert.ok(stored(empty)>0&&Math.abs(residual(empty))<1e-7)
assert.throws(()=>test({escape:0}))
console.log('HL-01: baseline, failures, rate, energy and single release passed')

import {assembly,packs} from '../dynamics/layout.mjs'
const original=assembly(defaults)
for(const [key,value] of Object.entries({barrel:102,third:86,fourth:100})){
 const kit={...defaults,[key]:value}
 const g=assembly(kit)
 assert.ok(!g.blocked&&g.links.every(l=>!l.bad))
 assert.notDeepEqual(g.xy,original.xy)
 const broken=test({...kit,xy:original.xy})
 assert.ok(broken.layout.blocked&&broken.x===0&&broken.n===0)
}
for(const delta of [-.3,.3]){
 const xy=structuredClone(original.xy)
 xy[2][0]+=delta
 for(const modules of Object.values(packs))assert.equal(test({xy,modules}).x,0)
}
const q=test({modules:packs.quartz})
assert.equal(q.n,30)
assert.ok(Math.abs(axes(q).display-30)<1e-6)
for(const k of packs.quartz)assert.equal(test({modules:packs.quartz.filter(p=>p!==k)}).x,0)
const sd=test({modules:packs.drive})
assert.ok(Math.abs(axes(sd).display-30)<.01&&sd.brake>0&&sd.wind<defaults.turns*2*Math.PI)
for(const k of ['crystal','brake'])assert.ok(test({modules:packs.drive.filter(p=>p!==k)}).x>sd.x*100)
assert.equal(test({modules:['spring','motor']}).x,0)
assert.equal(test({modules:packs.drive,turns:0}).x,0)
assert.throws(()=>test({xy:[[0,0]]}))
console.log('layout, blocked drives, quartz and glide passed')

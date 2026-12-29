import {movement,stepMovement,tuned} from '../dynamics/movement.mjs'
import {train} from '../dynamics/train.mjs'
import assert from 'node:assert/strict'
const m=movement({...tuned,bob:Number(process.argv[2]??tuned.bob),Q:Number(process.argv[3]??tuned.Q)})
let f
for(let i=0;i<100;i++)f=stepMovement(m,.001)
assert.ok(f.mesh0>0 && f.reverse1>0 && f.mesh2>0 && f.wire>0)
const {M,q,v}=m.a
assert.ok(Math.abs(q[4]-.000005971875)<1e-14)
console.log(train(M[4],M.slice(0,4)).inertia,q[3],v[3],q[5],v[5],q[6],v[6])
const K=(.00994+.2*m.p.bob)*9.81
console.log(M[6],K,Math.sqrt(M[6]*K)/m.p.Q,...M.slice(0,4))
console.log(M[5],m.p.drag)

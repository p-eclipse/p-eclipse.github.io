import {movement,stepMovement,tuned} from '../dynamics/movement.mjs'
import {ratios,r} from '../dynamics/train.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const data=readFileSync(process.argv[2]??new URL('../results/assembly/extend.jsonl',import.meta.url),'utf8')
const z=data.trim().split('\n').map(JSON.parse).find(z=>z.handoff)
const [x,w,a,b,p,v]=z.state
// Rebase by whole turns to retain precision. Keep lock parity and wire payout.
const m=movement(tuned)
for(let i=0;i<100;i++)stepMovement(m,.001)
m.beats=z.beats%2
const angle=m.beats*Math.PI/30+x
const {q}=m.a
for(let i=0;i<4;i++){
  q[i]+=ratios[i]*angle
  m.a.v[i]=ratios[i]*w
}
q[4]=-r*q[0]
m.a.v[4]=r*w/480
q[5]=a;q[6]=p;m.a.v[5]=b;m.a.v[6]=v
const offset=z.fall-q[4]
m.a.constraints.find(row=>row.name==='floor').gap=1.5-offset
m.t=z.handoff
let impact=null,slack=0,penetration=0
for(let i=0;i<16000&&!m.stop;i++){
  const f=stepMovement(m,.00025)
  assert.ok(f.floor>=0&&f.wire>=0)
  penetration=Math.max(penetration,offset+m.a.q[4]-1.5)
  if(f.floor>0){
    impact??=m.t
    slack=Math.max(slack,-r*m.a.q[0]-m.a.q[4])
  }
}
console.log({impact,slack,penetration,stop:m.stop,t:m.t})
assert.ok(impact&&slack>0&&penetration<1e-8)

import {movement,stepMovement,tuned} from '../dynamics/movement.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {rad} from '../dynamics/train.mjs'
for(const [scale,name] of [[1,'s1'],[2,'s2'],[4,'s3']]){
  const result=JSON.parse(readFileSync(new URL('../results/assembly/'+name+'.jsonl',import.meta.url),'utf8').split('\n')[0])
  const m=movement(tuned)
  for(let i=0;i<100;i++)stepMovement(m,.001)
  for(let i=0;i<11900*scale;i++)stepMovement(m,.001/scale)
  const delta=m.minMargin/rad-result.margin_deg
  const fallError=m.a.q[4]-result.fall_m
  assert.equal(m.beats,result.beats)
  assert.ok(Math.abs(delta)<1e-6 && Math.abs(fallError)<1e-9)
  console.log({scale,beats:m.beats,delta,fallError})
}

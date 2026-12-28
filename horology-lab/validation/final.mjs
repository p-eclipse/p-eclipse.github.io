import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {design} from '../cad/design.mjs'
import {movement,tuned} from '../dynamics/movement.mjs'
import {train} from '../dynamics/train.mjs'
const read=name=>readFileSync(new URL('../results/assembly/'+name,import.meta.url),'utf8')
const input=read('input.txt').trim().split(/\s+/).map(Number)
const model=movement(tuned)
assert.deepEqual(model.a.M.slice(0,4),input.slice(10,14))
assert.equal(train(.25,model.a.M.slice(0,4)).inertia,input[0])
assert.equal(input[14],model.a.M[5])
assert.equal(input[15],model.p.drag)
assert.equal(input[7],model.a.M[6])
const {extract,insert}=JSON.parse(read('sequence.json'))
assert.deepEqual([...extract].sort(),design.parts.map(p=>p.id).sort())
assert.deepEqual(extract.slice().reverse(),insert)
assert.ok(read('cad.txt').includes('solids '+extract.length+' collisions []'))
assert.equal(read('rotation.txt').match(/max mm2 0\.0$/gm)?.length,7)
const worker=JSON.parse(read('worker.json'))
assert.ok(worker.all_bytes_matched&&worker.over_32_MiB_rejected&&worker.maximum_pending_bytes<=32*1024**2)
assert.equal(worker.recovered_after_termination,worker.last_committed_before_termination)
assert.equal(worker.M3_resume_s,24)
for(const key of ['s3','s4']){
  const data=read(key+'.jsonl').trim().split('\n').map(JSON.parse)
  assert.equal(data.filter(x=>x.seconds%86400===0).length,8)
  assert.ok(data.find(x=>x.seconds===691200).intervalError_s<1)
}
console.log('CAD / inertias / input provenance / Worker results / daily records OK')

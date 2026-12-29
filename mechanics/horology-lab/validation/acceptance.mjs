// D04 dynamic checks for the tuned M3 fixture. S1/S2 are refinement runs.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=name=>readFileSync(new URL('../results/assembly/'+name+'.jsonl',import.meta.url),'utf8').trim().split('\n').map(JSON.parse)
for(const key of ['s3','s4']){
  const rows=read(key), end=rows.find(r=>r.seconds===691200)
  const diag=rows.find(r=>r.minForceN)
  assert.ok(end.margin_deg>0 && end.fall_m<1.5)
  assert.ok(end.worstRelativeBalance<=.001)
  assert.ok(diag.minForceN.length===4&&diag.minForceN.every(x=>x>0))
  if(key==='s3')assert.ok(rows.some(r=>r.identical&&r.replayedIntervals===10))
}
for(const [i,row] of read('compare').entries()){
  if(i===0)continue
  assert.ok(row.max_work_percent<=.5 && row.period_ppm<=10)
  for(const key of row.pair)assert.equal(read(key).find(r=>r.seconds===691200).beats,row.matched)
}
console.log('M3 capture, drive reactions, energy, period/work refinement and replay passed')

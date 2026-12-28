import assert from 'node:assert/strict'
import {movement,stepMovement} from '../dynamics/movement.mjs'
import {rad} from '../dynamics/train.mjs'
for(const h of [.001,.0005,.00025]){
  for(const options of [{display:false,backlash:0,fork:0},{display:false,fork:0},{}]){
    const m=movement(options)
    const times=[]
    for(let i=0;i<12/h;i++){
      const beats=m.beats
      const force=stepMovement(m,h)
      assert.ok(!m.stop,m.stop)
      assert.ok(force.wire>=0 && force.pallet>=0)
      if(m.beats!==beats)times.push(m.lastLock)
    }
    assert.equal(times.length,12)
    console.log(h,options,(times[11]-times[1])/5,m.minMargin/rad,m.a.q[4])
  }
}

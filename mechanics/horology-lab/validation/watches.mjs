import {strict as assert} from 'node:assert'
import {presets,createWatch,charge,advance,shake,turn,stopped,dateOf} from '../dynamics/watches.mjs'
for(const p of presets){
 const s=createWatch(p)
 advance(s,3600)
 assert.ok(Math.abs(s.display-3600)<.02)
 if(p.hz)assert.equal(s.ticks,p.hz*7200)
 if(p.quartz)assert.equal(s.ticks,3600)
 if(p.glide)assert.ok(Math.abs(s.speed-8)<.0001)
 console.log(p.id,s.ticks,s.display)
 const t=s.t
 s.reserve=0;advance(s,1);assert.equal(s.t,t)
 if(p.auto){shake(s);advance(s,1);assert.ok(s.t>t&&s.reserve>0)}
 else if(p.quartz)charge(s,p.hours)
 else turn(s,1)
 assert.ok(!stopped(s))
 if(p.date){
  const d=dateOf(s)
  s.crown=1;turn(s,1);assert.equal(dateOf(s),d+1)
 }
 s.crown=2;const old=s.offset;turn(s,1);assert.equal(s.offset-old,300)
 assert.equal(Boolean(stopped(s)),p.id!=='6497-1')
 s.crown=0;s.removed=['bridge'];assert.ok(stopped(s))
 s.removed=[];s.v=0;s.reserve=.05;advance(s,.5);assert.equal(s.reserve,0)
}
const q=createWatch(presets[3]);advance(q,.99);assert.equal(q.display,0);advance(q,.01);assert.equal(q.display,1)
const g=createWatch(presets[4]);advance(g,.125);assert.ok(g.display>0&&g.display<1)
g.friction=1.6;advance(g,5);assert.ok(Math.abs(g.speed-8)<1e-4)

import {assembly,stepAssembly,withDisplay} from './assembly.mjs'
import {rad,pallet,g} from './train.mjs'
import {nominal} from './clock.mjs'
import {inertias} from '../cad/design.mjs'
export const tuned={inertias:inertias.slice(0,4),anchor:inertias[4],drag:.01,bob:1.0091025,Q:998.35,backlash:.00005,fork:.00005,display:true}
const faces=[pallet(1),pallet(-1)]
// Diagnostic time-stepping model. The fourth shaft drives the anchor.
// The last two coordinates are the independent anchor and pendulum.
export function movement(options={}){
  const p={...nominal,backlash:.00005,fork:.00005,display:true,...options}
  const a=assembly({...p,inertias:p.display?withDisplay(p.inertias):p.inertias},p.backlash)
  for(const row of a.constraints)row.j.push(0,0)
  const angle=-p.amplitude*rad
  a.q.push(angle,angle)
  a.v.push(0,0)
  a.M.push(p.anchor,.02*.994**2/3+.2*(p.bob**2+.04**2/2))
  const limit=p.fork/2
  a.constraints.push({name:'forkA',gap:limit,j:[0,0,0,0,0,.1,-.1],bilateral:!limit})
  if(limit)a.constraints.push({name:'forkB',gap:limit,j:[0,0,0,0,0,-.1,.1]})
  return {a,p,beats:0,t:0,mode:'lock',stop:'',minMargin:Infinity}
}
export function stepMovement(m,h){
  if(m.stop)return
  const {a,p}=m
  const {q,v}=a
  const d=m.beats%2?-1:1, f=faces[d===1?0:1]
  const u=d*q[5], base=m.beats*6*rad
  const K=(.00994+.2*p.bob)*g
  const damping=Math.sqrt(K/a.M[6])/p.Q
  const kick=(angle,speed)=>speed-h*(K*Math.sin(angle)/a.M[6]+damping*speed)/2
  const before=v[6]
  a.v[6]=kick(q[6],before)
  if(m.mode==='lock' && u>=f.start && d*v[5]>0)m.mode='impulse'
  if(m.mode==='impulse' && u>=f.end)m.mode='drop'
  const contact=m.mode==='impulse'?f.face(u):{x:m.mode==='drop'?6*rad:0,slope:0}
  const j=[0,0,0,-.03,0,.03*d*contact.slope,0]
  const gap=.03*(base+contact.x-contact.slope*u)
  a.constraints.push({name:'pallet',j,gap})
  const force=stepAssembly(a,h,-p.drag*p.mass*g*.0098/480)
  a.constraints.pop()
  a.v[6]=kick(a.q[6],a.v[6])
  // Split at transitions so the far face cannot act before release.
  const crosses=m.mode==='lock' && d*a.q[5]>=f.start && d*a.v[5]>0 ||
    m.mode==='impulse' && d*a.q[5]>=f.end ||
    m.mode==='drop' && force.pallet>0
  if(crosses && h>1e-8){
    a.q=q
    a.v=v
    v[6]=before
    const first=stepMovement(m,h/2)
    if(m.stop)return first
    return stepMovement(m,h/2)
  }
  m.t+=h
  if(m.mode==='drop' && force.pallet>0){
    const angle=d*a.q[5]
    const margin=Math.min(angle+f.start,3.5*rad-angle)
    m.lastLock=m.t
    m.minMargin=Math.min(m.minMargin,margin)
    if(margin<=0)m.stop='포착 실패'
    else{m.beats++;m.mode='lock'}
  }
  if(Math.abs(a.q[5])>3.5*rad)m.stop='원호 이탈'
  if(m.mode==='impulse' && d*a.q[5]<f.start)m.stop='충격면 역전'
  return force
}

import assert from 'node:assert/strict'
import {tuned} from '../dynamics/movement.mjs'
import {rad} from '../dynamics/train.mjs'
// Transverse involute geometry, module 1. Angles in rad, dimensions in mm.
const alpha=20*rad
const inv=a=>Math.tan(a)-a
for(const [wheel,pinion,shift] of [[96,12,.35],[80,10,.45],[75,10,.45]]){
  const R=wheel/2,r=pinion/2
  const edges=[[R,-shift],[r,shift]].map(([radius,x])=>{
    const base=radius*Math.cos(alpha), tip=radius+1+x
    const arc=Math.PI/2+2*x*Math.tan(alpha)-.025
    const tipThickness=tip*(arc/radius+2*(inv(alpha)-inv(Math.acos(base/tip))))
    assert.ok(tipThickness>0 && x>=1-radius*Math.sin(alpha)**2)
    return {base,tipThickness,span:Math.sqrt(tip*tip-base*base)}
  })
  let minRatio=Infinity,minGap=Infinity,minRoot=Infinity
  for(const dx of [-.02,0,.02])for(const dy of [-.02,0,.02]){
    const a=Math.hypot(R+r+dy,dx)
    const beta=Math.acos((R+r)*Math.cos(alpha)/a)
    const contact=(edges[0].span+edges[1].span-a*Math.sin(beta))/(Math.PI*Math.cos(alpha))
    const clearance=a-(R+r)+.25
    const gap=a*(.05/(R+r)+2*(inv(beta)-inv(alpha)))
    minRatio=Math.min(minRatio,contact)
    minRoot=Math.min(minRoot,clearance)
    minGap=Math.min(minGap,gap)
  }
  assert.ok(minRatio>1 && minGap>0 && minRoot>0)
  console.log({wheel,pinion,minRatio,minGap,minRoot,tip:edges.map(e=>e.tipThickness)})
}
// Worst-case axial envelopes, including opposite end float at each bearing.
const layers=[[-2,2],[6.25,9.75],[14.5,17.5],[23,25],[27,29],[34,38]]
const separation=layers.slice(1).map(([lo],i)=>lo-layers[i][1]-.3)
assert.ok(Math.min(...separation)>0)
const bobClearance=100-40-tuned.bob*1000*Math.sin(3*rad)-.08
assert.ok(bobClearance>0)
for(const mass of [.25,2]){
  // Independent cylindrical steel test weights. The heavier weight is longer.
  const radius=15, height=mass*1e9/(7850*Math.PI*radius**2)
  const requiredDrop=1500+height+15
  const lateral=85-32-9.45-radius-5
  assert.ok(lateral>0)
  console.log({mass,height,requiredDrop,lateral})
}
console.log({separation,bobClearance})

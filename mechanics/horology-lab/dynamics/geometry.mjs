import {pallet,rad} from './train.mjs'
export function rotate([x,y],a){
  return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]
}
export function tooth(shift=0){
  const points=[[Math.sqrt(624),-1]]
  for(const sign of [-1,1])for(let i=0;i<=12;i++){
    const a=(sign===1?i:i-12)*Math.PI/24
    points.push(rotate([29.9699+.03*Math.cos(a),sign*.045+.03*Math.sin(a)],shift/30))
  }
  return [...points,[Math.sqrt(624),1]]
}
export function profile(side){
  const f=pallet(side)
  const t=Math.atan2(f.sy,f.sx)
  // Intersect offset lock circle and impulse line at their shared sharp edge.
  const H=f.sx*Math.cos(f.beta)+f.sy*Math.sin(f.beta)+f.radius
  const delta=Math.acos(H/f.lockRadius)
  const candidates=[f.beta+delta,f.beta-delta].map(x=>Math.atan2(Math.sin(x-t),Math.cos(x-t)))
  const turn=candidates.sort((a,b)=>Math.abs(a)-Math.abs(b))[0]
  const arc=Array.from({length:33},(_,i)=>rotate([f.lockRadius,0],
    t+side*2.65*rad*(1-i/32)+turn*i/32))
  const normal=rotate([f.radius,0],f.beta)
  return [...arc,[f.ex+normal[0],f.ey+normal[1]]]
}
// Area and polar second moment of a closed section, in mm² and mm⁴.
export function section(points){
  let area=0, polar=0
  points.forEach(([x,y],i)=>{
    const [u,v]=points[(i+1)%points.length]
    const cross=x*v-u*y
    area+=cross/2
    polar+=cross*(x*x+x*u+u*u+y*y+y*v+v*v)/12
  })
  return {area:Math.abs(area),polar:Math.abs(polar)}
}
export function escapeOutline(){
  const edge=tooth(), delta=Math.asin(1/25)
  return Array.from({length:30},(_,i)=>{
    const a=i*12*rad
    return [...edge.map(p=>rotate(p,a)),...Array.from({length:7},(_,j)=>
      rotate([25,0],a+delta+(12*rad-2*delta)*(j+1)/8))]
  }).flat()
}
export function wheelProperties(){
  const rim=section(escapeOutline())
  const hub=4, hole=1, inner=22, half=.9
  // Five constant-width spokes clipped by the hub and rim circles.
  let area=rim.area-Math.PI*(inner**2-hub**2+hole**2)
  let polar=rim.polar-Math.PI*(inner**4-hub**4+hole**4)/2
  for(let i=0;i<1000;i++){
    const y=half*(i+.5)/1000
    const a=Math.sqrt(hub**2-y*y), b=Math.sqrt(inner**2-y*y)
    area+=10*half*(b-a)/1000
    polar+=10*half*((b**3-a**3)/3+y*y*(b-a))/1000
  }
  return {kg:area*8500e-9,inertia:polar*8500e-15}
}

// Re-solve the center locus for the measured, translated insert.
// Limits are the lock/impulse intersection and the end of the impulse segment.
export function fitPallet(side,dx=0,dy=0){
  const f=pallet(side)
  const cos=Math.cos(f.beta),sin=Math.sin(f.beta)
  function zero(fn,lo,hi){
    const left=fn(lo)
    if(left*fn(hi)>0)throw Error('팰릿 경계 해 없음')
    for(let i=0;i<48;i++){
      const mid=(lo+hi)/2
      if(fn(mid)*left>0)lo=mid
      else hi=mid
    }
    return (lo+hi)/2
  }
  function face(u){
    const target=f.sx*cos+f.sy*sin
    return zero(x=>{
      const [a,b]=f.point(x,u)
      return (a-dx)*cos+(b-dy)*sin-target
    },-2*rad,8*rad)
  }
  function local(u){
    const [a,b]=f.point(face(u),u)
    return [a-dx,b-dy]
  }
  const start=zero(u=>Math.hypot(...local(u))-f.lockRadius-side*f.radius,-1.4*rad,-.3*rad)
  const end=zero(u=>{
    const [x,y]=local(u)
    return (x-f.ex)*(-sin)+(y-f.ey)*cos
  },.6*rad,1.6*rad)
  return {start,end,face}
}

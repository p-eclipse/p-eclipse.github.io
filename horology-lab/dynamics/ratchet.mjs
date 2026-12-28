import {ratchet} from '../cad/design.mjs'
import {r,g} from './train.mjs'
// Spring-loaded radial follower on a polygonal sawtooth.
// Positive input is winding. A steep return face transmits load on release.
export function windingCycle(mass,settings=ratchet){
  const {count,root,tip,preload,stiffness,mu}=settings
  const pitch=2*Math.PI/count, ramp=.96*pitch
  const a=root/1000,b=tip/1000
  const load=mass*g*r
  const flank=pitch-ramp
  const capacity=preload*a*(b*Math.cos(flank)-a)/(b*Math.sin(flank))
  if(load>=capacity)throw Error('폴 유지 토크 초과')
  let friction=0,peakTorque=0,normal=0
  const segments=128
  for(let i=0;i<segments;i++){
    const u=(i+.5)*ramp/segments
    const den=b*Math.sin(ramp-u)+a*Math.sin(u)
    const radius=a*b*Math.sin(ramp)/den
    const slope=(b*Math.cos(ramp-u)-a*Math.cos(u))/den
    const spring=preload+stiffness*(radius-a)
    const force=spring*Math.hypot(1,slope)/(1-mu*slope)
    if(!(force>0))throw Error('래칫 고착')
    normal=Math.max(normal,force)
    const ds=radius*Math.hypot(1,slope)*ramp/segments
    friction+=mu*force*ds
    peakTorque=Math.max(peakTorque,load+spring*radius*slope+mu*force*ds*segments/ramp)
  }
  const drop=preload*(b-a)+stiffness*(b-a)**2/2
  return {pitch,load,capacity,peakTorque,normal,friction,drop,work:load*pitch+drop+friction}
}

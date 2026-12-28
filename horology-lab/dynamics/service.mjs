import {g,r} from './train.mjs'
import {constants,energy} from './clock.mjs'

// A pawl holds whole ratchet teeth. Winding turns the drum relative to A01.
export function fall(s){return s.x*r/480-(s.lift??0)}
export function wind(clock,turns=1,teeth=48){
  const {p,s}=clock
  if(s.mode!=='lock'||s.w!==0||!(turns>0)||!Number.isFinite(turns))throw Error('잠금 상태에서 감을 수 있습니다.')
  const pitch=2*Math.PI*r/teeth
  const count=Math.floor(Math.min(fall(s)/pitch,turns*teeth))
  if(count<1)throw Error('래칫 한 칸만큼 더 내려간 후 감을 수 있습니다.')
  const lift=count*pitch
  s.lift=(s.lift??0)+lift
  s.stop=''
  return {type:'wind',time:s.t,count,lift,joules:p.mass*g*lift}
}
export function changeMass(clock,mass){
  const {p,s}=clock
  if(!Number.isFinite(mass)||mass<.1||mass>2||s.mode!=='lock')throw Error('잠금 시점에 100~2000 g을 선택하세요.')
  const before=energy(s,constants(p)),old=p.mass
  p.mass=mass
  return {type:'mass',time:s.t,old,mass,joules:energy(s,constants(p))-before+(mass-old)*g*(p.height+(s.lift??0))}
}

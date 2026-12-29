import {assembly} from './layout.mjs'
/* Reduced lever bench. SI angles and time, energies in µJ, torques in µN m.
   Ideal train, zero-duration half-tooth release at an armed centre crossing.
   Finite contact, draw, tooth clearances and start-up from rest are not modelled. */
export const tau=2*Math.PI
export const defaults={lever:'double',spring:800,turns:5,barrel:96,third:75,fourth:80,escape:15,
 inertia:1,stiffness:.24674,Q:160,efficiency:.12,launch:230,fault:'none'}
export const limits={spring:[200,1600,50],turns:[0,6,.5],barrel:[72,108,1],third:[60,90,1],
 fourth:[60,100,1],escape:[12,20,1],inertia:[.5,2,.05],stiffness:[.1,.8,.001],
 Q:[10,400,5],efficiency:[.02,.25,.01],launch:[0,300,5]}
export const levers={double:'양방향 · 반 피치',single:'단방향 · 한 피치'}
export const faults={none:'정상 조립',hold:'밸런스 고정',fork:'팰릿 포크 분리',train:'윤열 연결 해제',empty:'태엽 제거'}
export function check(c){
 if(!Object.hasOwn(levers,c.lever))throw Error('탈진 방식 오류')
 if(!Object.hasOwn(faults,c.fault))throw Error('조립 상태 오류')
 for(const [key,[lo,hi,step]] of Object.entries(limits))
  if(!Number.isFinite(c[key])||c[key]<lo||c[key]>hi||(step===1&&!Number.isInteger(c[key])))throw Error(key+' 범위 오류')
}
export function make(c=defaults){
 check(c)
 const layout=assembly(c),electronic=layout.type!=='mechanical'
 const I=c.inertia*.001,k=c.stiffness,omega=Math.sqrt(k/I)
 const a=electronic||c.fault==='hold'?0:-c.launch*tau/360
 const ratio=c.barrel/12*8*c.third/10*c.fourth/8
 const s={layout,c:structuredClone(c),pulses:0,brake:0,battery:layout.parts.includes('cell')?30000:0,I,k,omega,ratio,a,v:0,x:0,b:0,w:0,n:0,t:0,steps:0,armed:false,
  wind:!layout.parts.includes('spring')||c.fault==='empty'?0:c.turns*tau,loss:0,delivered:0,input:0,events:[],peak:Math.abs(a),trace:[],last:0}
 s.initial=energy(s)
 return s
}
export const stored=s=>s.c.spring*(.6*s.wind+.2*s.wind**2/(6*tau))
export const torque=s=>s.wind>0?s.c.spring*(.6+.4*s.wind/(6*tau)):0
export const free=s=>['fork','train'].includes(s.c.fault)
const freeI=s=>(s.layout.type==='drive'||s.c.fault==='fork')?.00008*s.ratio**2:.08
export const energy=s=>s.battery+stored(s)+.5*(s.I*s.v**2+s.k*s.a**2+freeI(s)*s.w**2)
export const residual=s=>energy(s)+s.loss-s.initial-s.input
export function wind(s){
 if(!s.layout.parts.includes('spring')||s.c.fault==='empty')return
 const before=stored(s)
 s.wind=Math.min(6*tau,s.wind+tau)
 s.input+=stored(s)-before
}
export function launch(s){
 if(s.layout.type!=='mechanical'||s.c.fault==='hold')return
 const e=energy(s)
 s.a=-s.c.launch*tau/360;s.v=0;s.armed=false;s.peak=Math.abs(s.a)
 s.input+=energy(s)-e
}
function unwind(s,delta){
 const amount=Math.min(s.wind,delta),before=stored(s)
 s.wind-=amount;s.b+=amount
 if(s.c.fault!=='train')s.x+=amount*s.ratio
 return before-stored(s)
}
export function axes(s){
 const fourth=s.x*8/s.c.fourth,third=fourth*10/s.c.third,center=third/8
 return {fourth,third,center,display:center*3600/tau}
}
function release(s,t){
 const step=(s.c.lever==="single"?tau:Math.PI)/s.c.escape/s.ratio
 if(s.wind<step)return
 const work=unwind(s,step),gain=work*s.c.efficiency
 s.delivered+=gain
 s.loss+=work-gain
 s.v=Math.sign(s.v)*Math.sqrt(s.v*s.v+2*gain/s.I)
 s.last=Math.sign(s.v)
 s.n++
 s.events.push({t,work,gain,x:s.x})
 if(s.events.length>100)s.events.shift()
}
// Closed-form underdamped oscillator between impulses.
function oscillator(s,h){
 const d=s.omega/(2*s.c.Q),f=Math.sqrt(s.omega**2-d*d)
 const e=Math.exp(-d*h),b=e*Math.sin(f*h)/f,r=e*Math.cos(f*h)
 const a=s.a,v=s.v
 s.a=(r+d*b)*a+b*v;s.v=(r-d*b)*v-b*s.omega**2*a
 s.loss+=.5*(s.I*(v*v-s.v*s.v)+s.k*(a*a-s.a*s.a))
}
export const dt=1/2000
// Equivalent motor reduction 3:1. The glide generator turns 48 times per control shaft revolution.
function electronic(s,h){
 if(s.layout.type==='quartz'){
  s.pulses+=32768*h
  if(s.pulses>=32768-1e-7&&s.battery>=1){
   s.pulses=Math.max(0,s.pulses-32768)
   s.x+=Math.PI/3;s.n++;s.battery--;s.loss++
  }
  return
 }
 const J=freeI(s),before=J*s.w*s.w/2
 const target=tau/6/s.ratio
 const drive=torque(s)
 // Generator feedback opposes motion only. No drive is supplied by the reference.
 const drag=500
 const desired=(drive-drag*target+J*(s.w-target)/.025)
 s.brake=s.layout.loose||s.w<=0?0:Math.max(0,Math.min(desired,drive+J*s.w/h))
 const w=s.wind>0?Math.max(0,s.w+h*(drive-drag*s.w-s.brake)/J):0
 const work=unwind(s,h*(s.w+w)/2)
 s.w=Math.min(w,Math.sqrt(2*(before+work)/J))
 s.loss+=before+work-J*s.w*s.w/2
}
export function tick(s){
 const h=dt
 if(s.layout.blocked){s.t=++s.steps*dt;return}
 if(s.layout.type!=='mechanical')electronic(s,h)
 else if(free(s)){
  // Reflected train inertia and viscous resistance, no escapement stops.
  const J=freeI(s),before=.5*J*s.w*s.w
  const drag=s.c.fault==='fork'?1.5:10
  const w=(s.w+h*torque(s)/J)/(1+h*drag/J)
  const drive=unwind(s,h*w)
  s.w=Math.min(w,Math.sqrt(2*(before+drive)/J))
  s.loss+=before+drive-.5*J*s.w*s.w
 }
 if(s.layout.type==='mechanical'&&s.c.fault!=='hold'){
  if(Math.abs(s.a)>=.4)s.armed=true
  const a=s.a,v=s.v,loss=s.loss
  oscillator(s,h)
  if(s.armed&&a*s.a<=0&&a!==0&&!free(s)){
   const d=s.omega/(2*s.c.Q),f=Math.sqrt(s.omega**2-d*d)
   const crossing=Math.atan(-a*f/(v+d*a))/f
   s.a=a;s.v=v;s.loss=loss
   oscillator(s,crossing)
   s.armed=false
   if(s.c.lever==='single'?s.v>0:Math.sign(s.v)!==s.last)release(s,s.t+crossing)
   oscillator(s,h-crossing)
  }
  if(s.v*v<0)s.peak=Math.abs(s.a)
 }
 s.t=++s.steps*dt
 if(s.steps%20===0){
  s.trace.push([s.a,s.x])
  if(s.trace.length>300)s.trace.shift()
 }
}
export function trial(c,seconds=30){
 const s=make(c)
 for(let i=0;i<seconds/dt;i++)tick(s)
 return s
}
export function measured(s){
 const a=s.events
 if(a.length<3||s.t-a.at(-1).t>1)return null
 return (a.length-1)/(s.c.lever==='double'?2:1)/(a.at(-1).t-a[0].t)
}


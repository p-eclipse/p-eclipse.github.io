// Educational reduced models. SI seconds and radians. Reserve is equivalent nominal run time.
export const presets=[
 ['NH35','TMI','자동 기계식',3,41,true,true],
 ['6497-1','ETA','수동 기계식',2.5,52,false,false],
 ['2824-2','ETA','자동 기계식',4,42,true,true],
 ['2035','MIYOTA','쿼츠',0,3*365*24,false,false],
 ['9R65','GRAND SEIKO','스프링 드라이브',0,72,true,true]
].map(([id,maker,name,hz,hours,auto,date])=>({id,maker,name,hz,hours,auto,date,quartz:id==='2035',glide:id==='9R65'}))
export const tau=Math.PI*2
export function createWatch(p){
 return {p,t:0,display:0,offset:36630,day:14,reserve:p.hours*3600*.72,phase:0,amp:4.65,
   ticks:0,rotor:0,v:0,wind:0,friction:1,ppm:0,speed:8,brake:.8,integral:0,
   crystal:0,crown:0,removed:[],signals:[],sample:0}
}
export function charge(s,hours){
 const old=s.reserve
 s.reserve=Math.max(0,Math.min(s.p.hours*3600,s.reserve+3600*hours))
 s.wind+=(s.reserve-old)/3600
}
export function turn(s,d){
 if(s.crown===2)s.offset+=d*300
 else if(s.crown===1)s.day+=d
 else if(!s.p.quartz&&d>0)charge(s,d*1.15)
}
export function shake(s,impulse=19){
 if(s.p.auto&&!s.removed.includes('rotor')){
  // Start-up travel before the free coast, including when the spring is empty.
  s.rotor+=Math.sign(impulse)*.25
  charge(s,.25/tau*.04)
  s.v+=impulse
 }
}
export const stopped=s=>s.removed.some(k=>k!=='rotor')?'부품 분리':s.crown===2&&s.p.id!=='6497-1'?'시간 설정':s.reserve<=0?'동력 소진':''
export const clockTime=s=>s.offset+s.display
export const dateOf=s=>1+((s.day-1+Math.floor(clockTime(s)/86400))%31+31)%31
export const angle=s=>s.amp*Math.sin(tau*s.phase)
export function advance(s,seconds){
 const {p}=s
 if(stopped(s))return
 const ref=1+s.ppm/1e6
 const drag=p.quartz?1:s.friction
 // Exact divider count for quartz. Mechanical rate sensitivity is an assumed calibration.
 const rate=ref*(1-(drag-1)*.00008)
 const step=1/240
 while(seconds>1e-10&&s.reserve>0){
  const dt=Math.min(seconds,step,s.reserve/drag)
  seconds-=dt;s.t+=dt;s.reserve=Math.max(0,s.reserve-dt*drag)
  if(p.auto&&Math.abs(s.v)>.00001){
   s.v*=Math.exp(-1.55*dt)
   s.rotor+=dt*s.v
   charge(s,Math.abs(s.v*dt)/tau*.04)
  }
  let signal
  if(p.hz){
   // Damped harmonic motion in phase/amplitude coordinates, energy impulse every half-cycle.
   s.phase+=dt*p.hz*rate
   s.amp*=Math.exp(-Math.PI*p.hz*drag*dt/230)
   const count=Math.floor(s.phase*2+1e-9)
   if(count>s.ticks){
    const torque=.72+.38*s.reserve/(3600*p.hours)
    s.amp=Math.sqrt(s.amp*s.amp+4.65**2*(1-Math.exp(-Math.PI/230))*torque)
    s.ticks=count;s.display=count/(2*p.hz)
   }
   signal=angle(s)/6
  }else{
   s.crystal+=dt*32768*ref
   const pulses=Math.floor(s.crystal+1e-6)
   if(p.quartz){
    s.ticks=Math.floor(pulses/32768);s.display=s.ticks
    signal=pulses%32768<2048?(s.ticks%2?1:-1):0
   }else{
    const error=s.speed-8*ref
    s.integral=Math.min(.8,Math.max(-.8,s.integral+error*dt))
    s.brake=Math.min(1.6,Math.max(0,.8+.48*error+1.8*s.integral))
    const drive=.9+.25*s.reserve/(3600*p.hours)
    s.speed=Math.max(0,s.speed+dt*(drive-.025*drag*s.speed-s.brake)/.09)
    s.phase+=dt*s.speed;s.display=s.phase/8;s.ticks=Math.floor(s.phase)
    signal=(s.speed-8)*10
   }
  }
  s.sample+=dt
  if(s.sample>=1/80-1e-10){
   s.sample-=1/80;s.signals.push(signal)
   if(s.signals.length>240)s.signals.shift()
  }
 }
 if(s.reserve<1e-7)s.reserve=0
}

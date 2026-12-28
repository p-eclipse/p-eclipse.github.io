import {g,r,rad,pallet,train} from './train.mjs'
const faces = [pallet(1), pallet(-1)]
// D11 rod and bob plus a balanced anchor. Replace estimates after CAD integration.
export const nominal = {mass:.25, amplitude:3, Q:2000, dt:.001, side:1,
  inertias:[.00012,.000042,.000026,.000005], bob:.994, anchor:.000012, drag:0, height:1.5}
export function create(options={}) {
  const p={...nominal,...options}
  if (![p.mass,p.Q,p.bob,p.drag,p.anchor,p.dt,p.height,p.amplitude,...p.inertias].every(Number.isFinite) ||
    p.mass<0 || p.bob<=0 || p.anchor<0 || p.drag<0 || p.drag>=1 || p.Q<=0 || p.dt<=0 || p.dt>.001 || p.height<=0 || p.inertias.length!==4 ||
    p.inertias.some(i=>i<=0) || ![1,-1].includes(p.side) || p.amplitude<.85 || p.amplitude>3.5)
    throw Error('입력 범위 오류')
  const initial={t:0,a:-p.side*p.amplitude*rad,v:0,x:0,w:0,side:p.side,mode:'lock',
    beats:0,loss:0,work:0,peak:p.amplitude,minimum:Infinity,stop:'',step:0}
  return {p,s:initial}
}
export function constants(p) {
  const I=.02*.994**2/3+.2*(p.bob**2+.04**2/2)+p.anchor, K=(.00994+.2*p.bob)*g
  const gear=train(p.mass,p.inertias)
  return {I,K,c:Math.sqrt(I*K)/p.Q,J:gear.inertia,T:gear.torque*(1-p.drag),travel:gear.travel}
}
export function energy(s,k) {
  return k.I*s.v*s.v/2+2*k.K*Math.sin(s.a/2)**2+k.J*s.w*s.w/2-k.T*s.x
}
export function run(clock, duration, event=()=>{}, maxBeats=Infinity) {
  const {p,s}=clock, k=constants(p)
  const {I,K,c,J,T}=k
  const until=s.t+duration
  const tol=p.tol??1e-8
  while(!s.stop && s.t<until && s.beats<maxBeats) {
    const d=s.side, f=faces[d===1?0:1], u=d*s.a, v=d*s.v
    const base=s.beats*6*rad
    const active=s.mode==='push'
    const free=s.mode==='chase'||s.mode==='drop'
    const startE=I*v*v/2+2*K*Math.sin(u/2)**2
    function trial(h) {
      let mid=v
      let reaction=0
      for(let j=0;j<10;j++){
        const angle=u+h*mid/2
        const force=-K*Math.sin(angle)-c*mid
        let acc=force/I
        if(active){
          const {slope,curvature}=f.face(angle)
          acc=(force+slope*(T-J*curvature*mid*mid))/(I+J*slope*slope)
          reaction=T-J*(slope*acc+curvature*mid*mid)
        }
        const next=v+h*acc/2
        if(Math.abs(next-mid)<1e-15){mid=next;break}
        if(j===9) throw Error('중점 수렴 실패 '+s.t)
        mid=next
      }
      const a=u+h*mid, b=2*mid-v
      const face=active?f.face(a):null
      const x=face?base+face.x:free?s.x+h*(s.w+h*T/(2*J)):s.x
      const w=face?face.slope*b:free?s.w+h*T/J:s.w
      return {a,b,x,w,reaction,loss:c*mid*mid*h}
    }
    let h=Math.min(p.dt,until-s.t)
    let q=trial(h)
    let kind='', gap
    if(s.mode==='lock' && q.a>=f.start && q.b>0) {
      kind='unlock';gap=z=>z.a-f.start
    } else if(s.mode==='chase' && q.x>=base+f.face(q.a).x) {
      kind='catch';gap=z=>z.x-base-f.face(z.a).x
    } else if(active && q.a>=f.end) {
      kind='release';gap=z=>z.a-f.end
    } else if(s.mode==='drop' && q.x>=(s.beats+1)*6*rad) {
      kind='lock';gap=z=>z.x-(s.beats+1)*6*rad
    } else if(v<0 && q.b>=0) {
      kind='peak';gap=z=>z.b
    }
    if(kind) {
      let lo=0, hi=h
      while(hi-lo>tol/100){
        const t=(lo+hi)/2
        if(gap(trial(t))>=0) hi=t
        else lo=t
      }
      h=hi;q=trial(h)
    }
    if(active && q.b<=0){s.stop='충격면에서 역전';break}
    if(active && q.reaction<0){s.stop='접촉 반력 소멸';break}
    if(active) {
      s.work+=I*q.b*q.b/2+2*K*Math.sin(q.a/2)**2-startE+q.loss
      s.minimum=Math.min(s.minimum,q.reaction)
    }
    s.a=d*q.a;s.v=d*q.b;s.t+=h;s.x=q.x;s.w=q.w;s.loss+=q.loss;s.step++
    if(kind==='unlock') {s.mode='chase';s.work=0}
    if(kind==='catch'){
      const {slope}=f.face(q.a)
      const before=I*q.b**2/2+J*q.w**2/2
      const after=(I*q.b+J*slope*q.w)/(I+J*slope**2)
      s.v=d*after;s.w=slope*after
      s.loss+=before-I*after**2/2-J*s.w**2/2
      s.work+=I*(after**2-q.b**2)/2
      s.mode='push'
    }
    if(kind==='release') s.mode='drop'
    if(kind==='lock'){
      s.margin=Math.min(q.a+f.start,3.5*rad-q.a)
      if(s.margin<=0) s.stop='포착 실패'
      else {
        s.loss+=J*q.w*q.w/2;s.w=0;s.beats++;s.x=s.beats*6*rad
        s.side=-d;s.mode='lock'
      }
    }
    if(kind==='peak') s.peak=Math.abs(q.a)/rad
    if(Math.abs(s.a)>3.5*rad)s.stop='원호 범위 초과'
    if(s.mode==='chase'&&q.a>f.end)s.stop='충격면 이탈'
    if(s.mode==='chase'&&q.b<=0)s.stop='기동 실패'
    if(s.x*k.travel-(s.lift??0)>=p.height)s.stop='낙하 한계'
    if(kind)event(kind,s)
  }
  return s
}

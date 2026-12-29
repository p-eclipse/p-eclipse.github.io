export const tau=2*Math.PI
export const kinds={none:'일반 축',spring:'태엽통',weight:'중력 드럼',motor:'쿼츠 모터',lever:'레버 탈진기',brake:'전자기 조속기',stop:'축 고정'}
export const powered=k=>['spring','weight','motor'].includes(k)
export const sample=()=>[
 {x:-90,y:0,kind:'spring',gears:[72,0,0,0]},
 {x:-46,y:0,kind:'none',gears:[16,80,0,0]},
 {x:-1,y:0,kind:'none',gears:[0,10,75,0]},
 {x:41.5,y:0,kind:'none',gears:[0,0,10,80]},
 {x:85.5,y:0,kind:'lever',gears:[0,0,0,8]}
]
export function validate(parts){
 if(!Array.isArray(parts)||parts.length>80)throw Error('축은 최대 80개입니다.')
 for(const p of parts){
  if(!p||![p.x,p.y].every(Number.isFinite)||Math.abs(p.x)>150||Math.abs(p.y)>100||
   !Object.hasOwn(kinds,p.kind)||!Array.isArray(p.gears)||p.gears.length!==4||
   p.gears.some(n=>!Number.isInteger(n)||n!==0&&(n<8||n>120)))throw Error('축 좌표 또는 잇수를 확인하세요.')
 }
}
export function snap(parts,i){
 const p=parts[i]
 let best=4,point
 parts.forEach((q,j)=>{
  if(i===j)return
  const dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy)
  p.gears.forEach((z,l)=>{
   if(!z||!q.gears[l]||!d)return
   const r=(z+q.gears[l])/2,err=Math.abs(d-r)
   if(err<best){point=[q.x+dx*r/d,q.y+dy*r/d];best=err}
  })
 })
 if(point&&Math.abs(point[0])<=150&&Math.abs(point[1])<=100)[p.x,p.y]=point
}
export function assemble(parts){
 validate(parts)
 const nodes=parts.map((p,i)=>({p,i,edges:[],angle:0,v:0,phase:[0,0,0,0],errors:[]}))
 const contacts=[],groups=[]
 for(const a of nodes){
  const p=a.p,r=Math.max(...p.gears)/2
  if(Math.abs(p.x)+r>150||Math.abs(p.y)+r>100)a.errors.push('플레이트 이탈')
  for(const b of nodes.slice(0,a.i)){
   const q=b.p,dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)
   const collide=reason=>{a.errors.push(reason);b.errors.push(reason)}
   if(d<Math.max(r,Math.max(...q.gears)/2)+1)collide('축 간섭')
   p.gears.forEach((z,l)=>{
    const w=q.gears[l]
    if(!z||!w)return
    const gap=d-(z+w)/2,dir=Math.atan2(dy,dx)
    if(gap<-.05-1e-9)collide('L'+(l+1)+' 치면 간섭')
    if(gap>.05+1e-9)return
    contacts.push({a,b,l,gap})
    if(gap<-.05-1e-9)return
    a.edges.push({to:b,l,ratio:-z/w,dir})
    b.edges.push({to:a,l,ratio:-w/z,dir:dir+Math.PI})
   })
  }
 }
 for(const root of nodes){
  if(root.group)continue
  const g={list:[root],u:0,v:0,fuel:6*tau,time:0,beats:0,a:-3,w:0,armed:false,last:0}
  groups.push(g);root.group=g;root.ratio=1
  for(const a of g.list)for(const e of a.edges){
   const b=e.to,r=a.ratio*e.ratio
   if(b.group){
    if(Math.abs(b.ratio-r)>1e-8*Math.max(1,Math.abs(r)))a.errors.push('순환 기어비 충돌')
   }else{
    b.group=g;b.ratio=r;g.list.push(b)
   }
  }
  // Index each independently mountable wheel against its neighbours.
  for(let l=0;l<4;l++){
   const seen=new Set()
   for(const n of g.list){
    if(seen.has(n))continue
    const todo=[n];seen.add(n)
    for(const a of todo)for(const e of a.edges){
     if(e.l!==l)continue
     const b=e.to,z=a.p.gears[l],w=b.p.gears[l]
     const angle=e.dir+Math.PI+((e.dir-a.phase[l])*z-tau*.5)/w
     if(!seen.has(b)){seen.add(b);todo.push(b);b.phase[l]=angle}
     else if(Math.abs(Math.sin((angle-b.phase[l])*w/2))>1e-5)a.errors.push('톱니 위상 충돌')
    }
   }
  }
  const sources=g.list.filter(n=>powered(n.p.kind)),controls=g.list.filter(n=>['lever','brake'].includes(n.p.kind))
  g.src=sources[0];g.reg=controls[0]
  g.reason=g.list.flatMap(n=>n.errors)[0]||
   (g.list.some(n=>n.p.kind==='stop')?'축 고정':sources.length>1?'동력원 중복':controls.length>1?'조속기 중복':
    !g.src?'동력 경로 없음':g.src.p.kind==='motor'&&g.reg?'이중 조속':'')
  // Re-root independently of traversal order.
  if(g.src){
   const queue=[g.src],seen=new Set(queue);g.src.ratio=1
   for(const n of queue)for(const e of n.edges)if(!seen.has(e.to)){
    seen.add(e.to);e.to.ratio=n.ratio*e.ratio;queue.push(e.to)
   }
  }
  g.J=g.list.reduce((sum,n)=>sum+n.ratio**2*(.001+n.p.gears.reduce((u,z)=>u+.02*(z/40)**4,0)),0)
 }
 return {nodes,groups,contacts}
}
export function step(world,h=.001){
 for(const g of world.groups){
  if(g.reason)continue
  const old=g.u
  g.time+=h
  if(g.src.p.kind==='motor'){
   const pulses=Math.floor(g.time+1e-8)
   g.u=pulses*tau/60;g.beats=pulses
  }else{
   const T=g.src.p.kind==='spring'?400+400*g.fuel/(6*tau):600
   const R=Math.abs(g.reg?.ratio??1)
   let du=0
   if(g.reg?.p.kind==='lever'){
    const a=g.a
    g.w+=h*(-.24674*g.a/.001-.098*g.w)
    g.a+=g.w*h
    if(Math.abs(g.a)>.4)g.armed=true
    const pitch=Math.PI/(15*R)
    if(g.armed&&a*g.a<=0&&g.last!==Math.sign(g.w)&&g.fuel>=pitch){
     g.last=Math.sign(g.w);g.armed=false;du=pitch;g.beats++
     const work=du*(T-(g.src.p.kind==='spring'?200*du/(6*tau):0))
     g.w=g.last*Math.sqrt(g.w*g.w+2*Math.min(.008,work*.08)/.001)
    }
   }else{
    const target=g.reg?tau/(6*R):Infinity
    g.v=Math.min(target,(g.v+h*T/g.J)/(1+h*(8/g.J+.1)))
    du=Math.min(g.fuel,h*g.v)
   }
   g.u+=du;g.fuel-=du
  }
  for(const n of g.list){n.angle=n.ratio*g.u;n.v=(g.u-old)*n.ratio/h}
 }
}


// Millimetres. Every profile is a planar section extruded about its midplane.
import {rotate,escapeOutline,profile,section} from '../dynamics/geometry.mjs'
import {rad} from '../dynamics/train.mjs'
const tau=2*Math.PI
export const materials={brass:8500,steel:7850,bronze:8800,aluminium:2700}
const circle=(r,n=128)=>Array.from({length:n},(_,i)=>rotate([r,0],tau*i/n))
const box=(x,y,w,h)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w/2,y+b*h/2])
const inv=t=>Math.tan(t)-t
function gear(n,shift,m=1){
  const R=n*m/2, base=R*Math.cos(20*rad), root=R+m*(shift-1.25), tip=R+m*(1+shift)
  const start=Math.max(base,root)
  const flank=Array.from({length:11},(_,i)=>{
    const r=start+(tip-start)*i/10
    const a=(m*(Math.PI/2+2*shift*Math.tan(20*rad))-.025)/(2*R)+inv(20*rad)-inv(Math.acos(base/r))
    return rotate([r,0],-a)
  })
  if(root<base)flank.unshift(flank[0].map(v=>v*root/base))
  const pair=[...flank,...flank.slice().reverse().map(([x,y])=>[x,-y])]
  return Array.from({length:n},(_,i)=>pair.map(p=>rotate(p,tau*i/n))).flat()
}
function windows(hub,inner,count,width){
  return Array.from({length:count},(_,i)=>{
    const points=[]
    for(const r of [inner,hub]){
      const a=Math.asin(width/(2*r))
      for(let j=0;j<=32;j++){
        const t=r===hub?32-j:j
        points.push(rotate([r,0],tau*i/count+a+(tau/count-2*a)*t/32))
      }
    }
    return points
  })
}
export const parts=[]
const ys=[0,54,99,141.5,183.9264]
const bores=[2,1.5,1.5,1,1.5]
function add(id,axis,z,height,material,outline,holes=[],angle=0,x=0,y=ys[axis]??0){
  if(angle && holes.length)holes[0]=holes[0].map(point=>rotate(point,-angle))
  const outer=section(outline)
  const inner=holes.map(section)
  const factor=height*materials[material]
  const mass=(outer.area-inner.reduce((s,a)=>s+a.area,0))*factor*1e-9
  const I=(outer.polar-inner.reduce((s,a)=>s+a.polar,0))*factor*1e-15
  parts.push({id,axis,z,height,material,outline,holes,angle,x,y,mass,I})
}
for(const [i,n,shift,depth,hub,inner,count,width] of [
  [0,96,-.35,2,7,41,6,4],[1,80,-.45,1.5,6,34,5,3],
  [2,75,-.45,1.2,5,32,5,2.5],[3,30,0,1,4,22,5,1.8]]){
  add(i===3?'EW-01':'GW-0'+(i+1),i,8*i,depth,'brass',i===3?escapeOutline():gear(n,shift),
    [circle(bores[i]),...windows(hub,inner,count,width)],(i===3?42.5:90)*rad)
  if(i)add('PN-0'+(i+1),i,8*(i-1),[0,4,3.5,3][i],'steel',gear(i===1?12:10,i===1?.35:.45),
    [circle(bores[i])],-90*rad+Math.PI/(i===1?12:10))
}
for(let i=0;i<5;i++){
  const r=bores[i]
  const lo=i===0?-44:i===4?-88:-11, hi=i===1||i===3?45:39
  add('AR-'+i,i,(lo+hi)/2,hi-lo,'steel',circle(r))
  for(const z of [-8,36])add('BR-'+i+'-'+z,-1,z,4,'bronze',circle(r+1),[circle(r+.01)],0,0,ys[i])
}
add('DR',0,-32,20,'aluminium',circle(9.55),[circle(2)])
for(const z of [-43,-21])add('flange'+z,0,z,1,'aluminium',circle(13),[circle(2)])
export const ratchet={count:48,root:10,tip:11,preload:1.6,stiffness:650,mu:.08}
const ratchetEdge=Array.from({length:48},(_,i)=>[rotate([10,0],tau*i/48),rotate([11,0],tau*(i+.96)/48)]).flat()
add('ratchet',0,-17,1.5,'steel',ratchetEdge.map(([x,y])=>[x,-y]),[circle(2)])
// Balanced hub and two mirror arms, solid spring-steel crutch with a counterweight.
add('anchor',4,28,2,'steel',[[-23,-20],[-2,3],[2,3],[23,-20],[21,-22],[0,-2],[-21,-22]],[circle(1.5)])
for(const d of [-1,1])add('PL'+d,4,24,2,'steel',[...profile(d),[22*d,-19]])
add('fork',4,-65,1,'steel',box(0,-51,2,96))
function firstMoment(poly){
  return Math.abs(poly.reduce((s,[x,y],i)=>{
    const [u,v]=poly[(i+1)%poly.length]
    return s+(x*v-u*y)*(y+v)/6
  },0))
}
const moment=parts.filter(p=>p.axis===4&&p.id!=='AR-4').reduce((s,p)=>s+firstMoment(p.outline)*p.height,0)
add('counter',4,-65,moment/(8*19*16),'steel',box(0,16,8,19))
for(const i of [1,3])add('DS-'+i,i,43,1.2,'brass',gear(30,0,.8),[circle(bores[i])])
export const inertias=ys.map((_,i)=>parts.filter(p=>p.axis===i).reduce((s,p)=>s+p.I,0))

// Auxiliary geometry. Output hand loads use the reflected D05 preset.
for(const z of [-8,36]){
  const holes=ys.map((y,i)=>circle(bores[i]+1.02).map(([x,t])=>[x,t+y]))
  for(const x of [-61,61])for(const y of [-48,198]){
    holes.push(circle(1.6).map(([a,b])=>[x+a,y+b]))
    add('screw-'+[x,y,z],-1,z===36?38.9:-10.9,1.8,'steel',circle(3),[],0,x,y)
  }
  add('plate'+z,-1,z,4,'brass',box(0,75,140,270),holes)
}
for(const x of [-61,61])for(const y of [-48,198])
  add('post-'+[x,y],-1,14,40,'brass',circle(4),[circle(1.5)],0,x,y)
for(const y of [54,141.5]){
  add('reverse'+y,-1,43,1.2,'brass',gear(30,0,.8),[circle(1)],Math.PI-Math.PI/30,24,y)
  add('output'+y,-1,54,32,'steel',circle(1),[],0,24,y)
}
add('intermediate',-1,48,20,'steel',circle(1.2),[],0,48,54)
add('sleeve',-1,59,16,'brass',circle(1.8),[circle(1.05)],0,24,54)
for(const [id,n,x,z,m,k,rr,angle] of [
 ['M1',12,24,48,1,.35,1,0],['M2',36,48,48,1,-.35,1.2,Math.PI/36],
 ['M3',12,48,53,.8,.35,1.2,0],['M4',48,24,53,.8,-.35,1.8,Math.PI/48]
])add(id,-1,z,1.2,'brass',gear(n,k,m),[circle(rr)],angle,x,54)
add('display',-1,58.5,3,'brass',box(31,97,74,126),
  [[24,54,1.9],[24,141.5,1.1],[48,54,1.3]].map(([x,y,r])=>circle(r).map(([a,b])=>[a+x,b+y])))
for(const x of [5,57])for(const y of [90,115])
  add('stud-'+[x,y],-1,47.5,19,'brass',circle(2),[],0,x,y)
for(const [id,y,z,len,bore] of [['hour',54,66,27,1.8],['minute',54,69,39,1],['second',141.5,69,16,1]]){
  add(id,-1,z,1,'brass',[[-2.5,-6],[2.5,-6],[2.5,3],[.45,len],[-.45,len],[-2.5,3]],[circle(bore)],0,24,y)
}
add('pawl',-1,-17,1.4,'steel',[[10,0],[11.3,.05],[13,.05],[13,-.3],[11.3,-.3]])
add('rod',-1,-85,1,'steel',box(0,-500,2.56,988),[],0,0,ys[4])
const thickness=.2/(section(circle(40)).area*8500e-9)
add('bob',-1,-84.5+thickness/2,thickness,'brass',circle(40),[],0,0,ys[4]-1009.1025)
add('weight',-1,-32,30,'steel',box(0,-94,.25/(30*38*7850e-9),38),[],0,9.8,0)
export const design={revision:'HL-G01.2',units:'mm',materials,parts,ratchet,inertias}
